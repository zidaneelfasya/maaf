import Link from "next/link";
import { Poppins, Dancing_Script } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`min-h-screen w-full bg-[#fff0f5] flex flex-col items-center justify-center text-center p-4 ${poppins.className}`}>
      
      {/* Decorative background element if needed */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
         <div className="absolute top-10 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
         <div className="absolute -bottom-8 left-20 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 space-y-6">
        <h1 className="text-6xl md:text-9xl font-bold tracking-widest text-pink-300 drop-shadow-sm">
          Sayang
        </h1>
        
        <div className={`text-2xl md:text-4xl text-gray-500 mt-4 ${dancingScript.className}`}>
          Aku buat ini untuk Kamu hehe
        </div>

        <div className="pt-8 px-4 ">
          <Link href="/flores" 
             className="inline-block mx-4 py-4 bg-pink-400 text-white rounded-full text-xl font-medium 
                        shadow-lg shadow-pink-200 hover:bg-pink-500 hover:scale-105 
                        transition-all duration-300 tracking-wide">
             Click Me
          </Link>
        </div>
      </div>
    </div>
  );
}
