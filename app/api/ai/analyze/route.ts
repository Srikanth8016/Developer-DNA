import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';

export async function POST(req: Request) {
    try {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ 
                error: "REAGENTS_MISSING: OpenAI API key not detected in system environment.",
                details: "Set OPENAI_API_KEY in .env to initiate deep neural synthesis."
            }, { status: 401 });
        }

        await connectDB();
        const activities = await Activity.find({}).sort({ date: -1 }).limit(100);

        if (activities.length === 0) {
            return NextResponse.json({ error: "DNA_SPARSE: Insufficient neural fragments for deep analysis." }, { status: 400 });
        }

        // Prepare data for GPT
        const summary = activities.map(a => `- ${a.title} (${a.type}, ${a.hours}H, Tags: ${a.tags})`).join('\n');

        const prompt = `
        You are the Code DNA Master Intelligence. Analyze this developer's activity logs and provide a professional, industrial-grade report.
        Strictly follow this JSON format:
        {
          "strengths": ["string"],
          "weaknesses": ["string"],
          "recommendations": ["string"],
          "technical_dna": "short summary of their profile",
          "trajectory": {
             "current_role": "string",
             "next_target": "string",
             "missing_fragments": "string"
          }
        }

        DEVELOPER DATA:
        ${summary}
        `;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a high-fidelity developer skill analyzer. Respond ONLY in valid JSON.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.7
            })
        });

        const result = await response.json();
        
        if (!response.ok) {
            return NextResponse.json({ error: "Handshake Failed", details: result.error?.message }, { status: response.status });
        }

        const aiContent = JSON.parse(result.choices[0].message.content);
        return NextResponse.json({ success: true, analysis: aiContent });

    } catch (error: any) {
        console.error("AI Sync Error:", error);
        return NextResponse.json({ error: "NEURAL_SYNAPSE_FAULT", details: error.message }, { status: 500 });
    }
}
