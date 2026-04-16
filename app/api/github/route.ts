import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session: any = await getServerSession(authOptions);
    const body = await req.json();
    
    // Use session username if available, otherwise fallback to typed username
    const username = session?.provider === 'github' ? session.user.name : body.username;
    const token = session?.provider === 'github' ? session.accessToken : null;

    if (!username) return NextResponse.json({ error: 'Username required or not linked' }, { status: 400 });

    const headers: any = { 'User-Agent': 'Code-DNA-App' };
    if (token) headers['Authorization'] = `token ${token}`;

    // Fetch events (OAuth token allows private repo event scanning if scope is granted)
    const eventsRes = await fetch(`https://api.github.com/users/${username}/events/public?per_page=60`, {
        headers
    });
    
    // FETCH REPO DATA FOR LANGUAGE ANALYSIS (Deep Insight)
    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`, {
        headers
    });

    if (!eventsRes.ok) {
        return NextResponse.json({ error: 'GitHub processing failed. Ensure username is correct.' }, { status: 400 });
    }

    const events = await eventsRes.json();
    const repos = await reposRes.ok ? await reposRes.json() : [];

    // Extract tech stack from repository data
    const languages: Set<string> = new Set();
    repos.forEach((repo: any) => {
        if (repo.language) languages.add(repo.language);
    });
    const techStack = Array.from(languages).slice(0, 5).join(', ').toLowerCase();
    
    // Expand detection to more event types to ensure non-zero imports
    const supportedEvents = events.filter((e: any) => 
        ['PushEvent', 'CreateEvent', 'PullRequestEvent', 'IssuesEvent'].includes(e.type)
    );

    if (supportedEvents.length === 0) {
        return NextResponse.json({ success: true, message: 'No debuggable activity found on GitHub.', imported: 0 });
    }

    await connectDB();
    let importedCount = 0;

    for (const event of supportedEvents) {
        const repoName = event.repo.name;
        const eventId = event.id; // GitHub global event ID for deduplication
        
        // Check if we already imported this entire event to prevent duplicates
        const existing = await Activity.findOne({ externalId: `gh-${eventId}` });
        if (existing) continue;

        let title = '';
        let hours = 0.5;
        let type = 'logic';

        if (event.type === 'PushEvent') {
            const commits = event.payload.commits || [];
            if (commits.length === 0) continue;
            
            // Map the first commit message if available
            const msg = commits[0].message.toLowerCase();
            title = `Push to ${repoName}: ${commits[0].message.substring(0, 40)}...`;
            hours = Math.min(2, commits.length * 0.5); // Max 2 hours per push sync
            type = detectType(msg);
        } else if (event.type === 'PullRequestEvent') {
            const pr = event.payload.pull_request;
            title = `PR ${event.payload.action} in ${repoName}: ${pr.title}`;
            hours = 1.0;
            type = detectType(pr.title.toLowerCase());
        } else if (event.type === 'CreateEvent') {
            title = `Initialized ${repoName} (${event.payload.ref_type})`;
            hours = 0.5;
            type = 'infra';
        } else {
            // Fallback for issues or other events
            title = `${event.type} in ${repoName}`;
            hours = 0.2;
            type = 'logic';
        }

        const newActivity = new Activity({
            title,
            type,
            hours,
            date: new Date(event.created_at),
            tags: techStack ? `github, ${techStack}` : 'github, auto-sync',
            project: repoName,
            externalId: `gh-${eventId}`,
            userId: session?.user?.id || 'public'
        });

        await newActivity.save();
        importedCount++;
    }

  return NextResponse.json({ success: true, imported: importedCount });
  } catch (error: any) {
    console.error("GH Sync Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

function detectType(text: string): string {
    if (text.includes('ui') || text.includes('css') || text.includes('tailwind') || text.includes('design') || text.includes('font')) return 'ui';
    if (text.includes('api') || text.includes('db') || text.includes('mongo') || text.includes('server') || text.includes('back')) return 'backend';
    if (text.includes('perf') || text.includes('optimize') || text.includes('speed')) return 'perf';
    if (text.includes('ci') || text.includes('docker') || text.includes('k8s') || text.includes('deploy')) return 'infra';
    return 'logic';
}
