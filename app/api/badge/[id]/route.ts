import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';
import User from '@/models/User';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const activities = await Activity.find({});
    
    const totalHours = activities.reduce((sum, a) => sum + a.hours, 0);
    const topSkill = "UI/UX"; // Simplified for the badge

    // Simple SVG generation
    const svg = `
      <svg width="200" height="40" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="40" rx="4" fill="#0F100F" stroke="#D4FF00" stroke-width="1"/>
        <text x="10" y="25" font-family="monospace" font-size="10" fill="#A3A3A3" font-weight="bold" letter-spacing="1">CODE_DNA</text>
        <line x1="80" y1="10" x2="80" y2="30" stroke="#2C2D2A" stroke-width="1"/>
        <text x="90" y="25" font-family="monospace" font-size="10" fill="#D4FF00" font-weight="black">${totalHours.toFixed(1)}H_LOGGED</text>
      </svg>
    `;

    return new NextResponse(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'no-cache'
      }
    });
  } catch (err) {
    return NextResponse.json({ error: 'Badge Failure' }, { status: 500 });
  }
}
