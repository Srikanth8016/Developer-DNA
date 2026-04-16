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
    const activities = await Activity.find({ userId }).sort({ date: -1 });
    return NextResponse.json({ success: true, count: activities.length, data: activities }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const session: any = await getServerSession(authOptions);
    const userId = session?.user?.id || 'public';
    const body = await req.json();

    await connectDB();
    const activity = await Activity.create({ ...body, userId });

    // Fire & Forget Discord Webhook Logic
    try {
       const user = await User.findOne();
       if (user && user.webhookUrl && user.webhookUrl.includes('discord.com/api/webhooks')) {
           const colorMap: Record<string, number> = { ui: 15418782, backend: 3447003, logic: 16753920, infra: 9807270, perf: 10181046 };
           const payload = {
              username: "Code DNA",
              avatar_url: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
              embeds: [{
                 title: "🧬 New Activity Logged",
                 description: `**${user.name || 'Developer'}** just deployed new DNA vectors!`,
                 color: colorMap[body.type] || 3447003,
                 fields: [
                   { name: "Task", value: body.title, inline: true },
                   { name: "Vector Hub", value: body.type.toUpperCase(), inline: true },
                   { name: "Time Computed", value: `⏱️ ${body.hours} Hours`, inline: true }
                 ],
                 footer: { text: "Code DNA | Automated Neural Tracker" },
                 timestamp: new Date().toISOString()
              }]
           };
           fetch(user.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(e => console.error(e));
       }
    } catch (e) {
       console.error("Webhook processing failed", e);
       // Ensure failure in webhook doesn't break actual database POST.
    }

    return NextResponse.json({ success: true, data: activity }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if(!id) return NextResponse.json({ success: false, error: 'Target ID required' }, { status: 400 });
    
    await connectDB();
    await Activity.findByIdAndDelete(id);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
