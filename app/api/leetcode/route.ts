import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session: any = await getServerSession(authOptions);
    const userId = session?.user?.id || 'public';
    const { username } = await req.json();
    if (!username) return NextResponse.json({ error: 'Username required' }, { status: 400 });

    // Fetch stats from public LeetCode wrapper API
    const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);

    if (!res.ok) {
        return NextResponse.json({ error: 'LeetCode processing failed. Ensure username is correct.' }, { status: 400 });
    }

    const data = await res.json();
    
    if (data.status === "error" || data.totalSolved === 0) {
        return NextResponse.json({ message: 'No solved problems found or invalid user.', imported: 0 });
    }

    await connectDB();

    // Heuristics: 
    // Easy = 0.5 hours of Logic
    // Medium = 1 hour of Logic
    // Hard = 2 hours of Logic
    const logicHours = (data.easySolved * 0.5) + (data.mediumSolved * 1) + (data.hardSolved * 2);

    const newActivity = new Activity({
        title: `LeetCode Global Sync: ${data.totalSolved} Problems Solved`,
        type: 'logic',
        hours: Math.round(logicHours * 10) / 10, // round to 1 decimal
        date: new Date(),
        tags: 'leetcode, ds, algorithm, auto-import',
        userId
    });

    await newActivity.save();

    return NextResponse.json({ 
      success: true, 
      imported: 1, 
      details: `${data.easySolved} Easy, ${data.mediumSolved} Medium, ${data.hardSolved} Hard` 
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Failed to fetch LeetCode data' }, { status: 500 });
  }
}
