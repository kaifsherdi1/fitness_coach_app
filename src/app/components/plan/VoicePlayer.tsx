'use client';
import { useState, useCallback } from 'react';
import { Button } from "../../components/ui/button";
import { Play, Pause, Volume2 } from 'lucide-react';

interface VoicePlayerProps {
  text: string;
  title: string;
}

export function VoicePlayer({ text, title }: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const speakText = useCallback(async () => {
    // Mock TTS - just show that it would play
    console.log('TTS would play:', text.substring(0, 50) + '...');

    // Simulate playing for 2 seconds
    setIsPlaying(true);
    setTimeout(() => {
      setIsPlaying(false);
    }, 2000);
  }, [text]);

  return (
    <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl mb-8">
      <Button
        variant="outline"
        size="sm"
        onClick={speakText}
        className="flex items-center gap-2"
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        <Volume2 className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium text-blue-900">{title}</span>
    </div>
  );
}
