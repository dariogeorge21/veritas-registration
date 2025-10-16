import { RegistrationForm } from './components/RegistrationForm';
import { ParticleBackground } from './components/ParticleBackground';
import { Cross, Sparkles, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(135deg, #1e3a8a 0%, #1e40af 25%, #1f2937 75%, #000000 100%)`,
        }}
      />

      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `url('https://www.shutterstock.com/shutterstock/videos/3795512811/thumb/1.jpg?ip=x480')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <ParticleBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="pt-8 pb-4 px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cross className="w-10 h-10 text-divine-gold animate-glow" />
            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
              Veritas
            </h1>
            <Cross className="w-10 h-10 text-divine-gold animate-glow" />
          </div>
          <p className="text-xl md:text-2xl text-white/95 font-semibold drop-shadow-md">
            Jesus Youth Pala - Seeking Truth, Living Faith
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Sparkles className="w-5 h-5 text-divine-gold animate-glow" />
            <p className="text-lg text-white/90 italic">
              &quot;I am the way, the truth, and the life&quot; - John 14:6
            </p>
            <Sparkles className="w-5 h-5 text-divine-gold animate-glow" />
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
          <RegistrationForm />
        </div>

        <footer className="py-6 px-4 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Link
              href="/registration-details"
              className="inline-flex items-center justify-center gap-2 bg-divine-gold-dark hover:bg-divine-gold text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105"
              title="View registration details"
            >
              <Users className="w-5 h-5" />
              <span className="hidden sm:inline">View Registrations</span>
              <span className="sm:hidden">Registrations</span>
            </Link>
          </div>
          <p className="text-white/80 text-sm md:text-base">
            For more information, contact <br />Ashish: +91 89217 49318 <br /> Anto: +91 62825 86348
          </p>
          <p className="text-white/60 text-xs md:text-sm mt-2">
            May God bless you abundantly
          </p>
        </footer>
      </div>
    </main>
  );
}
