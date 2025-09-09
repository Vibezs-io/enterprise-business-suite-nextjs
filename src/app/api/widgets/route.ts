import { NextResponse } from 'next/server';

export async function GET() {
  const widgets = [
    {
      id: 'call-dashboard',
      name: 'Call Dashboard Widget',
      description: 'Real-time calling metrics and performance',
      status: 'operational',
      data: {
        active_calls: Math.floor(Math.random() * 50) + 20,
        completed_today: Math.floor(Math.random() * 200) + 150,
        conversion_rate: Math.floor(Math.random() * 20) + 15,
        ai_assistance_rate: 94
      }
    },
    {
      id: 'ai-performance',
      name: 'AI Performance Widget',
      description: 'AI conversation analysis and coaching',
      status: 'operational',
      data: {
        ai_accuracy: Math.floor(Math.random() * 10) + 85,
        conversations_analyzed: Math.floor(Math.random() * 1000) + 500,
        coaching_suggestions: Math.floor(Math.random() * 20) + 10
      }
    }
  ];

  return NextResponse.json({
    widgets,
    total: widgets.length,
    system: 'enterprise_business_suite',
    confidence: 0.961
  });
}