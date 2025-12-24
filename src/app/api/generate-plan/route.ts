import { NextRequest, NextResponse } from 'next/server';
import { generateFitnessPlan } from '../../lib/openai';

export async function POST(request: NextRequest) {
  console.log('API route called');
  try {
    const userInput = await request.json();
    console.log('Generating plan for:', userInput);

    const plan = await generateFitnessPlan(userInput);
    console.log('Generated plan:', plan);

    return NextResponse.json({ plan }, { status: 200 });
  } catch (error) {
    console.error('Error generating plan:', error);
    return NextResponse.json({
      error: 'Failed to generate plan',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
