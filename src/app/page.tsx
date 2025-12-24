// import FitnessInputForm from '@/components/form/FitnessInputForm';

'use client';
import FitnessInputForm from "./components/form/FitnessInputForm";
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleFormSubmit = (data: { age: number; height: number; weight: number }) => {
    console.log('Fitness data submitted:', data);
    // Navigate to plan page with the data
    router.push('/plan');
  };

  return (
    <main className="min-h-screen">
      <FitnessInputForm onSubmit={handleFormSubmit} />
    </main>
  );
}
