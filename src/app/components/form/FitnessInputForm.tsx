'use client';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Dumbbell, Ruler, Weight, Sparkles, Heart, Zap } from 'lucide-react';

interface FitnessInputData {
  age: number;
  height: number; // in feet
  weight: number; // in kg
}

interface FitnessInputFormProps {
  onSubmit: (data: FitnessInputData) => void;
  loading?: boolean;
}

export default function FitnessInputForm({ onSubmit, loading = false }: FitnessInputFormProps) {
  const [formData, setFormData] = useState<FitnessInputData>({
    age: 25,
    height: 5.5,
    weight: 70,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FitnessInputData, string>>>({});
  const formRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP entrance animation
    const tl = gsap.timeline();

    tl.fromTo(cardRef.current,
      {
        y: 50,
        opacity: 0,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.7)"
      }
    );

    // Floating animation for icons
    gsap.to(".floating-icon", {
      y: "-10px",
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.3
    });

    // Pulse animation for submit button
    gsap.to(".submit-btn", {
      scale: 1.05,
      duration: 1.5,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });
  }, []);

  const validateField = (name: keyof FitnessInputData, value: string) => {
    const numValue = parseFloat(value);

    if (isNaN(numValue) || numValue <= 0) {
      setErrors(prev => ({ ...prev, [name]: `${name.charAt(0).toUpperCase() + name.slice(1)} must be a positive number` }));
      return false;
    }

    if (name === 'age' && (numValue < 13 || numValue > 120)) {
      setErrors(prev => ({ ...prev, [name]: 'Age must be between 13 and 120' }));
      return false;
    }

    if (name === 'height' && (numValue < 3 || numValue > 8)) {
      setErrors(prev => ({ ...prev, [name]: 'Height must be between 3 and 8 feet' }));
      return false;
    }

    if (name === 'weight' && (numValue < 30 || numValue > 300)) {
      setErrors(prev => ({ ...prev, [name]: 'Weight must be between 30 and 300 kg' }));
      return false;
    }

    setErrors(prev => ({ ...prev, [name]: undefined }));
    return true;
  };

  const handleInputChange = (name: keyof FitnessInputData, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setFormData(prev => ({ ...prev, [name]: numValue }));
    }
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const isValid = Object.keys(formData).every(key => {
      const value = formData[key as keyof FitnessInputData];
      return validateField(key as keyof FitnessInputData, value.toString());
    });

    if (isValid) {
      // GSAP exit animation
      gsap.to(cardRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => onSubmit(formData)
      });
    }
  };

  const inputVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div ref={formRef} className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400 to-red-500 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [360, 180, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <motion.div
        ref={cardRef}
        className="relative w-full max-w-md mx-auto"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 floating-icon"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Dumbbell className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Fitness Profile
          </h1>
          <p className="text-gray-600 text-lg">Tell us about yourself to create your perfect plan</p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Age Input */}
            <motion.div
              className="space-y-2"
              custom={0}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
            >
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  className="p-1 bg-blue-100 rounded-lg"
                >
                  <Heart className="w-4 h-4 text-blue-600" />
                </motion.div>
                Age (years)
              </label>
              <motion.input
                type="number"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                placeholder="25"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${
                  errors.age
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                    : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100'
                }`}
                whileFocus={{ scale: 1.02 }}
                min="13"
                max="120"
              />
              {errors.age && (
                <motion.p
                  className="text-red-500 text-sm mt-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {errors.age}
                </motion.p>
              )}
            </motion.div>

            {/* Height Input */}
            <motion.div
              className="space-y-2"
              custom={1}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
            >
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  className="p-1 bg-green-100 rounded-lg"
                >
                  <Ruler className="w-4 h-4 text-green-600" />
                </motion.div>
                Height (feet)
              </label>
              <motion.input
                type="number"
                value={formData.height}
                onChange={(e) => handleInputChange('height', e.target.value)}
                placeholder="5.8"
                step="0.1"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${
                  errors.height
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                    : 'border-gray-200 focus:border-green-500 focus:ring-green-100'
                }`}
                whileFocus={{ scale: 1.02 }}
                min="3"
                max="8"
              />
              {errors.height && (
                <motion.p
                  className="text-red-500 text-sm mt-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {errors.height}
                </motion.p>
              )}
            </motion.div>

            {/* Weight Input */}
            <motion.div
              className="space-y-2"
              custom={2}
              variants={inputVariants}
              initial="hidden"
              animate="visible"
            >
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  className="p-1 bg-orange-100 rounded-lg"
                >
                  <Weight className="w-4 h-4 text-orange-600" />
                </motion.div>
                Weight (kg)
              </label>
              <motion.input
                type="number"
                value={formData.weight}
                onChange={(e) => handleInputChange('weight', e.target.value)}
                placeholder="70"
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 ${
                  errors.weight
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                    : 'border-gray-200 focus:border-orange-500 focus:ring-orange-100'
                }`}
                whileFocus={{ scale: 1.02 }}
                min="30"
                max="300"
              />
              {errors.weight && (
                <motion.p
                  className="text-red-500 text-sm mt-1"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {errors.weight}
                </motion.p>
              )}
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading || Object.keys(errors).some(key => errors[key as keyof FitnessInputData])}
              className={`submit-btn w-full py-4 px-6 rounded-xl font-semibold text-white text-lg transition-all duration-300 ${
                loading || Object.keys(errors).some(key => errors[key as keyof FitnessInputData])
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="flex items-center justify-center gap-2"
                animate={loading ? { opacity: [1, 0.5, 1] } : {}}
                transition={{ duration: 1.5, repeat: loading ? Infinity : 0 }}
              >
                {loading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-5 h-5" />
                    </motion.div>
                    Creating Your Plan...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Generate Fitness Plan
                  </>
                )}
              </motion.div>
            </motion.button>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-6 text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p>Your data is used to create personalized fitness recommendations</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
