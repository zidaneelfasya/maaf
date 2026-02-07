import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["300", "400", "600"],
  subsets: ["latin"],
});

export default function TimePage() {
  return (
    <div className={`min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center ${poppins.className}`}>
      <div className="max-w-md w-full space-y-8 fade-in visible">
        <div className="w-16 h-1 bg-white/20 mx-auto rounded-full"></div>
        
        <h1 className="text-3xl md:text-4xl font-light text-pink-100">
            Aku Mengerti.
        </h1>
        
        <p className="text-gray-300 text-lg leading-relaxed">
            Ambillah waktumu sebanyak yang kau butuhkan. Tidak perlu terburu-buru.
        </p>
        
        <p className="text-gray-300 text-lg leading-relaxed">
            Aku akan menunggu di sini sampai kamu siap.
        </p>

        <div className="pt-12">
            <Link href="/" className="text-sm text-gray-500 hover:text-white transition-colors">
                &larr; Kembali ke halaman utama
            </Link>
        </div>
      </div>
    </div>
  );
}
