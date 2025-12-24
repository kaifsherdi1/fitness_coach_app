'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PlanDisplay } from "@/components/plan/PlanDisplay";
import { Button } from "@/components/ui/button";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
// @ts-ignore
import autoTable from 'jspdf-autotable';

export default function PlanPage() {
  const [planData, setPlanData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('fitnessPlan');
    if (saved) {
      setPlanData(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Your 7-Day Fitness Plan", 20, 20);

    // For now, just save basic PDF without table
    // TODO: Fix jspdf-autotable integration
    doc.text("Workout Plan:", 20, 40);
    let y = 50;
    planData?.plan.workout_plan.forEach((day: any) => {
      doc.text(`${day.day}:`, 20, y);
      y += 10;
      day.exercises.forEach((ex: any) => {
        doc.text(`  ${ex.name} - ${ex.sets} sets x ${ex.reps}`, 30, y);
        y += 8;
      });
      y += 5;
    });

    doc.save('fitness-plan.pdf');
  };

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
  if (!planData) return <div>No plan found. <a href="/" className="text-blue-600">Generate one</a></div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Your Personalized Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hi {planData.user.name}! Here's your 7-day workout & diet plan tailored just for you.
          </p>
          <Button onClick={exportPDF} className="mt-8 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-lg px-8 py-3">
            📄 Download PDF
          </Button>
        </div>
        
        <PlanDisplay plan={planData.plan} />
      </motion.div>
    </div>
  );
}
