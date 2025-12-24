import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Mock image generation for demo purposes
export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    console.log('Generating mock image for:', prompt);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate dynamic, varied images based on the prompt
    const fitnessImages = [
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', // push-ups
      'https://images.unsplash.com/photo-1434608519344-49d77bba6f3a?w=400&h=300&fit=crop', // squats
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop', // plank
      'https://images.unsplash.com/photo-1594736797933-d0401ba4c4a8?w=400&h=300&fit=crop', // pull-ups
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', // lunges
      'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=300&fit=crop', // burpees
      'https://images.unsplash.com/photo-1540206458710-2b34e4a8c5f0?w=400&h=300&fit=crop', // dips
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', // mountain climbers
      'https://images.unsplash.com/photo-1506629905607-0b5dfb7e0b8c?w=400&h=300&fit=crop', // jumping jacks
      'https://images.unsplash.com/photo-1540206458710-2b34e4a8c5f0?w=400&h=300&fit=crop', // full body circuit
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop', // rest day
    ];

    const foodImages = [
      'https://images.unsplash.com/photo-1490474504059-b0ccb2f0a8b3?w=400&h=300&fit=crop', // oatmeal
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // chicken salad
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // fish with quinoa
      'https://images.unsplash.com/photo-1488477304112-4944851de03d?w=400&h=300&fit=crop', // greek yogurt
      'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=300&fit=crop', // apple with peanut butter
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop', // scrambled eggs
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // turkey wrap
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // salmon
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop', // smoothie
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // quinoa bowl
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // beef stir-fry
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop', // tuna salad
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // whole grain toast
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // egg muffins
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop', // pancakes
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop', // omelette
    ];

    // Determine if it's a food or exercise prompt
    const isFood = prompt.toLowerCase().includes('breakfast') ||
                   prompt.toLowerCase().includes('lunch') ||
                   prompt.toLowerCase().includes('dinner') ||
                   prompt.toLowerCase().includes('snack') ||
                   prompt.toLowerCase().includes('oatmeal') ||
                   prompt.toLowerCase().includes('chicken') ||
                   prompt.toLowerCase().includes('fish') ||
                   prompt.toLowerCase().includes('salad') ||
                   prompt.toLowerCase().includes('yogurt') ||
                   prompt.toLowerCase().includes('apple');

    // Select appropriate image array and generate varied index
    const imageArray = isFood ? foodImages : fitnessImages;
    const hash = prompt.split('').reduce((a: number, b: string) => a + b.charCodeAt(0), 0);
    const imageIndex = hash % imageArray.length;

    const imageUrl = imageArray[imageIndex];

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}
