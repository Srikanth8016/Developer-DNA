import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session: any = await getServerSession(authOptions);
    const userId = session?.user?.id || 'public';
    const { apiKey } = await req.json();
    if (!apiKey) return NextResponse.json({ error: 'WakaTime Secret API Key required' }, { status: 400 });

    const keyCleaned = apiKey.trim();

    // Fetch stats from WakaTime last 7 days endpoint
    const res = await fetch(`https://wakatime.com/api/v1/users/current/stats/last_7_days?api_key=${keyCleaned}`);

    if (!res.ok) {
        return NextResponse.json({ error: 'WakaTime processing failed. Ensure your Secret API Key is correct.' }, { status: 400 });
    }

    const json = await res.json();
    const data = json.data;

    if (!data || !data.total_seconds || data.total_seconds === 0) {
        return NextResponse.json({ message: 'No coding activity found in the last 7 days.', imported: 0 });
    }

    await connectDB();

    const languages: any[] = data.languages || [];
    
    // Categorize time heuristically
    let uiSec = 0, logicSec = 0, backendSec = 0, infraSec = 0;

    for (let lang of languages) {
       const lower = lang.name.toLowerCase();
       if (lower.includes('html') || lower.includes('css') || lower.includes('react') || lower.includes('vue') || lower.includes('svelte')) {
           uiSec += lang.total_seconds;
       } else if (lower.includes('sql') || lower.includes('go') || lower.includes('mongo') || lower.includes('php') || lower.includes('ruby')) {
           backendSec += lang.total_seconds;
       } else if (lower.includes('docker') || lower.includes('yaml') || lower.includes('bash') || lower.includes('shell')) {
           infraSec += lang.total_seconds;
       } else {
           // Default fallback is Core Logic (JS, TS, Python, Java, C++, etc.)
           logicSec += lang.total_seconds;
       }
    }

    const importedActivities = [];

    const saveSegment = async (seconds: number, type: string, description: string) => {
        const hoursRounded = Math.round((seconds / 3600) * 10) / 10;
        if (hoursRounded >= 0.1) {
            const act = new Activity({
                title: `WakaTime Pulse (Last 7 Days): ${description}`,
                type: type,
                hours: hoursRounded,
                date: new Date(),
                tags: 'wakatime, auto-import, editor',
                userId
            });
            await act.save();
            importedActivities.push(act);
        }
    };

    await saveSegment(uiSec, 'ui', 'UI/UX Integration');
    await saveSegment(logicSec, 'logic', 'Algorithmic/Core Logic');
    await saveSegment(backendSec, 'backend', 'Backend Systems');
    await saveSegment(infraSec, 'infra', 'Infra/DevOps Configuration');

    return NextResponse.json({ 
      success: true, 
      imported: importedActivities.length, 
      details: data.human_readable_total 
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Failed to authenticate or fetch WakaTime data' }, { status: 500 });
  }
}
