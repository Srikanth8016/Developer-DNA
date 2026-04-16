import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
  try {
    await connectDB();
    // For this single-user DNA dashboard, we grab the first user or return a default
    let user = await User.findOne();
    if (!user) {
      user = await User.create({ name: 'Developer', email: 'dev@codedna.com' });
    }
    return NextResponse.json({ success: true, data: user }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();
    let user = await User.findOne();
    if (user) {
      user = await User.findByIdAndUpdate(user._id, body, { new: true });
    } else {
      user = await User.create(body);
    }
    return NextResponse.json({ success: true, data: user }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
