'use client';
import { motion } from 'framer-motion';
import { VoicePlayer } from './VoicePlayer';
import { ImageModal } from '../../components/plan/ImageModal';
import { FitnessPlan } from '../../types/fitness';

interface PlanDisplayProps {
  plan: FitnessPlan;
}

export function PlanDisplay({ plan }: PlanDisplayProps) {
  return (
    <div className="space-y-12">
      {/* Workout Plan */}
      <section className="bg-white rounded-3xl p-8 shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          🏋️ Workout Plan
        </h2>
        <VoicePlayer 
          text={plan.workout_plan.map(d => `${d.day}: ${d.exercises.map(e => `${e.name} ${e.sets}x${e.reps}`).join(', ')}`).join('. ')} 
          title="Read full workout" 
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {plan.workout_plan.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 p-6 rounded-2xl border-l-4 border-orange-500"
            >
              <h3 className="text-2xl font-bold mb-6">{day.day}</h3>
              <div className="space-y-4">
                {day.exercises.map((exercise, exIndex) => (
                  <div key={exIndex} className="p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">{exercise.name}</h4>
                      <ImageModal exerciseName={exercise.name} mealName="" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600">
                      <span>Sets: {exercise.sets}</span>
                      <span>Reps: {exercise.reps}</span>
                      <span>Rest: {exercise.rest}</span>
                      <span className="font-semibold text-orange-600">{exercise.equipment}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Diet Plan */}
      <section className="bg-white rounded-3xl p-8 shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          🍽️ Diet Plan
        </h2>
        <VoicePlayer 
          text={plan.diet_plan.map(d => `${d.day}: ${Object.values(d.meals).join(', ')}`).join('. ')} 
          title="Read full diet" 
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {plan.diet_plan.map((day, index) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-gradient-to-br from-emerald-50 to-green-50 p-6 rounded-2xl border-l-4 border-emerald-500"
            >
              <h3 className="text-2xl font-bold mb-6">{day.day}</h3>
              <div className="space-y-3">
                {Object.entries(day.meals).map(([meal, description]) => (
                  <div key={meal} className="p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group">
                    <div className="flex items-start justify-between mb-2 group-hover:text-emerald-700">
                      <h4 className="font-bold capitalize">{meal.replace(/^\w/, c => c.toUpperCase())}</h4>
                      <ImageModal exerciseName="" mealName={description} />
                    </div>
                    <p className="text-gray-700">{description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-3xl p-12 text-center shadow-2xl">
        <h2 className="text-4xl font-bold mb-8">💡 Daily Motivation</h2>
        <VoicePlayer text={plan.tips_motivation} title="Listen to tips" />
        <blockquote className="text-xl italic mt-8 p-8 bg-white/20 rounded-2xl backdrop-blur-sm">
          "{plan.tips_motivation}"
        </blockquote>
      </section>
    </div>
  );
}
