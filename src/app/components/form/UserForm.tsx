'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { UserInput } from '../../types/fitness';
import { savePlanToStorage } from '../../lib/storage';
import { Dumbbell, Target, TrendingUp, MapPin, Utensils } from 'lucide-react';

export default function UserForm() {
  const [formData, setFormData] = useState<UserInput>({
    name: '',
    age: 25,
    gender: 'male',
    height: 170,
    weight: 70,
    goal: 'general_fitness',
    level: 'beginner',
    location: 'home',
    diet: 'vegetarian',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan');
      }

      const data = await response.json();
      savePlanToStorage({ user: formData, plan: data.plan });
      router.push('/plan');
    } catch (error) {
      console.error('Plan generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md mx-auto shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Fitness Coach
          </CardTitle>
          <CardDescription>Create your personalized 7-day plan</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <Input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                placeholder="Height (cm)"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
              />
              <Input
                type="number"
                placeholder="Weight (kg)"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
              />
            </div>

            <Select value={formData.gender} onValueChange={(v: "male" | "female" | "other") => setFormData({ ...formData, gender: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={formData.goal} onValueChange={(v: "weight_loss" | "muscle_gain" | "general_fitness") => setFormData({ ...formData, goal: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Fitness Goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight_loss">Weight Loss</SelectItem>
                <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                <SelectItem value="general_fitness">General Fitness</SelectItem>
              </SelectContent>
            </Select>

            <Select value={formData.level} onValueChange={(v: "beginner" | "intermediate" | "advanced") => setFormData({ ...formData, level: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Fitness Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>

            <Select value={formData.location} onValueChange={(v: "home" | "gym" | "outdoor") => setFormData({ ...formData, location: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Workout Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="home">Home</SelectItem>
                <SelectItem value="gym">Gym</SelectItem>
                <SelectItem value="outdoor">Outdoor</SelectItem>
              </SelectContent>
            </Select>

            <Select value={formData.diet} onValueChange={(v: "vegetarian" | "non_veg" | "vegan" | "keto") => setFormData({ ...formData, diet: v })}>
              <SelectTrigger>
                <SelectValue placeholder="Diet Preference" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="non_veg">Non-Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
                <SelectItem value="keto">Keto</SelectItem>
              </SelectContent>
            </Select>

            <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" disabled={loading}>
              {loading ? 'Generating Plan...' : 'Generate My Plan'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
