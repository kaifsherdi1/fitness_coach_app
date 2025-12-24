🏋️ AI Fitness Coach App

An AI-powered fitness assistant built using Next.js that generates personalized workout and diet plans using Large Language Models (LLMs).
The application also supports voice narration and AI-generated images for a rich and interactive fitness experience.

🚀 Project Overview

The AI Fitness Coach App helps users achieve their fitness goals by creating fully personalized workout routines and diet plans based on individual inputs such as body metrics, fitness level, and dietary preferences.

All plans are generated dynamically using AI — no hardcoded workouts or meals.

✨ Key Features
👤 User Input

Users can provide:

Name, Age, Gender

Height & Weight

Fitness Goal (Weight Loss, Muscle Gain, Maintenance, etc.)

Fitness Level (Beginner / Intermediate / Advanced)

Workout Location (Home / Gym / Outdoor)

Dietary Preference (Veg / Non-Veg / Vegan / Keto)

Optional details like medical history and stress level

🧠 AI-Powered Plan Generation
🏋️ Workout Plan

Daily exercise routines

Sets, reps, and rest time

Goal-oriented and level-based workouts

🥗 Diet Plan

Meal-wise breakdown:

Breakfast

Lunch

Dinner

Snacks

Personalized nutrition suggestions

💬 AI Tips & Motivation

Daily motivational quotes

Lifestyle and posture tips

Fitness consistency guidance

🔊 Voice Features

Read My Plan functionality using Text-to-Speech

Powered by ElevenLabs

Users can listen to:

Workout Plan

Diet Plan

🖼️ AI Image Generation

Clicking on any exercise or meal generates a visual representation using AI.

Examples:

Barbell Squat → Gym exercise image

Grilled Chicken Salad → Food image

Supported APIs:

OpenAI Images

Gemini Nano Banana

Replicate (or any free AI image model)

📄 Additional Features

Export fitness plan as PDF

Light / Dark mode

Save generated plans (Local Storage or Supabase)

Regenerate plans anytime

Smooth animations using Framer Motion / GSAP

Daily AI-powered motivation section

🛠️ Tech Stack
Category	Technologies
Frontend	Next.js / React.js
Styling	Tailwind CSS / Shadcn UI / Chakra UI
AI Models	OpenAI / Gemini / Claude / XAI
Voice	ElevenLabs (Text-to-Speech)
Images	OpenAI Images / Gemini Nano Banana / Replicate
Storage	Local Storage / Supabase
Deployment	Vercel / Netlify
⚙️ Installation & Setup
# Clone the repository
git clone https://github.com/kaifsherdi1/fitness_coach_app.git

# Navigate into project folder
cd fitness_coach_app

# Install dependencies
npm install

# Start development server
npm run dev

🔑 Environment Variables

Create a .env.local file and add:

NEXT_PUBLIC_OPENAI_API_KEY=your_openai_api_key
ELEVENLABS_API_KEY=your_elevenlabs_api_key
NEXT_PUBLIC_IMAGE_API_KEY=your_image_api_key


⚠️ Do not commit .env.local to GitHub.

📁 Project Structure
fitness_coach_app/
├─ app/
├─ components/
├─ lib/
├─ public/
├─ styles/
├─ README.md
├─ package.json

🧠 Prompt Engineering

Dynamic prompts created from user inputs

Context-aware AI responses

Fully personalized content generation

Supports plan regeneration

📜 License

This project is licensed under the MIT License.

👨‍💻 Author

Kaif Ahmed Sherdi
Full-Stack Developer | AI Enthusiast