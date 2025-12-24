'use client';
import { useState } from 'react';
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "../ui/dialog";
import { Image as ImageIcon, Loader2 } from 'lucide-react';

interface ImageModalProps {
  exerciseName: string;
  mealName: string;
}

export function ImageModal({ exerciseName, mealName }: ImageModalProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const prompt = exerciseName || mealName;

  const generateImage = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await response.json();
      setImageUrl(data.imageUrl);
    } catch (error) {
      console.error('Image generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
          <ImageIcon className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogTitle>{prompt}</DialogTitle>
        <DialogDescription>Generate and view images related to this exercise or meal.</DialogDescription>
        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="h-8 w-8 animate-spin mr-2" />
              Generating image...
            </div>
          ) : imageUrl ? (
            <img src={imageUrl} alt={prompt} className="w-full h-96 object-contain rounded-lg" />
          ) : (
            <Button onClick={generateImage} className="w-full">
              Generate Image
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
