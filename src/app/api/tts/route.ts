import { NextRequest, NextResponse } from 'next/server';

// Mock TTS for demo purposes - returns a simple audio response
export async function POST(request: NextRequest) {
  console.log('Mock TTS request received');

  // Create a simple mock audio response (empty for now, could add a beep sound later)
  const mockAudio = new Uint8Array(1024); // Empty audio data

  return new NextResponse(mockAudio.buffer, {
    headers: {
      'Content-Type': 'audio/wav',
      'Content-Length': mockAudio.length.toString(),
    },
  });
}
