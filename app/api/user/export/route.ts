import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';
import User from '@/models/User';

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    const session: any = await getServerSession(authOptions);
    const userId = session?.user?.id || 'public';

    await connectDB();
    const user = (userId && userId !== 'public') ? await User.findById(userId) : await User.findOne();
    const activities = await Activity.find({ userId }).sort({ date: -1 });
    
    // Assemble payload
    const exportData = {
       profile: user || {},
       metrics: {
         totalActivities: activities.length,
         totalHours: activities.reduce((sum, a) => sum + a.hours, 0),
         exportDate: new Date().toISOString()
       },
       neuralLog: activities
    };

    return new NextResponse(JSON.stringify(exportData, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': 'attachment; filename="code_dna_export.json"'
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Failed to compile data export' }, { status: 500 });
  }
}
