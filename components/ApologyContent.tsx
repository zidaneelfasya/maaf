"use client";
import React, { useEffect } from "react";
import Image from "next/image";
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

export default function ApologyContent() {
  const images = [
    "/our_photos/foto-1.jpeg",
    "/our_photos/foto-4.jpeg",
    "/our_photos/foto-5.jpeg",
    "/our_photos/foto-6.jpeg",

    "/our_photos/foto-3.jpeg",
    "/our_photos/foto-2.jpeg",

    "/our_photos/foto-7.jpeg",
    "/our_photos/foto-8.jpeg",
    "/our_photos/foto-9.jpeg",
    "/our_photos/foto-10.jpeg",
    "/our_photos/foto-11.jpeg",
    "/our_photos/foto-12.jpeg",
    "/our_photos/foto-13.jpeg",
  ];

  // Text content distributed across the images
  const storySegments = [
    { title: "Maaf", text: "Dari Kejadian Ini Aku sangat menyesal dari lubuk hatiku yang terdalam" },
    { title: "Aku Sadar", text: "Aku minta maaff sayang, dari kejadian ini aku akan berubah menjadi pribadi yang lebih baik, kuat dan menjadi cowok atau pacar yang sayang banget sm kamu." },
    { title: "Aku minta maaf", text: "nggk ada alasan yang bisa membenarkan kesalahanku, aku yang salah. Aku hanya ingin kamu tahu, aku benar-benar minta maaf." },
    { title: "Mengingat Kamu", text: "Setiap momen sama kamu sangat berharga bagiku. aku sayang banget sama kamu" },
    { title: null, text: "Tawamu..." },
    { title: null, text: "Senyummu..." },
    { title: null, text: "Segala hal tentangmu, aku nggk mau kehilangan itu." },
    { title: "Aku Berjanji", text: "Untuk belajar lebih baik lagi. Untuk mendengarkan lebih baik lagi." },
    { title: "Bukan Janji Kosong", text: "Aku akan berkomitmen untuk menjaga hatimu lebih hati-hati mulai sekarang, untuk membuat kamu lebih nyaman lebih aman dan lebih bahagia sama aku" },
    { title: "Terima Kasih", text: "Karena masih ada di sini, atau setidaknya, masih membaca ini." },
    { title: null, text: "Kamu adalah bagian terindah dalam hidupku." },
    { title: "Makasih ayang", text: "Aku sayang banget sama kamu. kamu nggk ada yang lain di dunia ini" },
    { title: "I Love You", text: "Selalu, dan selamanya." },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("appear");
          }
        });
      },
      { threshold: 0.3 } // Trigger when 30% visible
    );

    document.querySelectorAll(".story-slide").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`w-full bg-[#fff0f5] text-gray-800 ${poppins.className}`}>
      
      {/* Intro Text just below the flowers */}
      <div className="py-20 px-6 text-center space-y-4 bg-white/50 backdrop-blur-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-pink-400">Scroll perlahan ke bawah</p>
        <div className="w-px h-16 bg-pink-300 mx-auto mt-4"></div>
      </div>

      {images.map((src, index) => (
        <section 
          key={index} 
          className="story-slide min-h-screen sticky top-0 flex flex-col items-center justify-center p-6 pb-32 bg-[#fff0f5] overflow-hidden"
          style={{ zIndex: index + 1 }} // Stacking context if we want sticky effect
        >
          {/* Optional: Make every even section slightly different background */}
          <div className={`absolute inset-0 -z-10 ${index % 2 === 0 ? 'bg-pink-50' : 'bg-white'}`} />

          <div className="relative w-full max-w-md h-[60vh] md:h-[70vh] shadow-2xl rounded-lg overflow-hidden transform transition-all duration-[1500ms] ease-in-out scale-95 opacity-0 slide-content group">
            <Image
              src={src}
              alt={`Memory ${index + 1}`}
              fill
              className="object-cover hover:scale-105 transition-transform duration-[2000ms]"
              priority={index < 2} // Load first couple images eagerly
            />
            
            {/* Dark Overlay for text readability */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-500" />

            {/* Centered Text inside the card */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white space-y-4 transform transition-all duration-[1500ms] delay-500 translate-y-4 opacity-0 slide-text z-20">
              {storySegments[index]?.title && (
                <h2 className={`${dancingScript.className} text-4xl md:text-6xl text-pink-200 drop-shadow-lg mb-2`}>
                  {storySegments[index].title}
                </h2>
              )}
              <p className="text-base md:text-xl font-light leading-relaxed drop-shadow-md max-w-xs mx-auto">
                {storySegments[index]?.text}
              </p>
            </div>
          </div>
        </section>
      ))}

      <div className="min-h-[50vh] flex flex-col items-center justify-center bg-white p-8 space-y-8 z-50 relative">
        <h2 className={`text-3xl font-bold text-gray-800 ${dancingScript.className}`}>Apa keputusanmu?</h2>
         <div className="space-y-4 w-full max-w-xs">
            {/* Button: Aku sayang kamu juga */}
            <a href="https://wa.me/6282235594074?text=Aku%20sayang%20kamu%20juga" 
                target="_blank"
                className="block w-full py-4 px-6 bg-pink-400 text-white text-center rounded-full 
                      hover:bg-pink-500 transition-all duration-300 shadow-lg shadow-pink-200
                      text-lg font-medium tracking-wide">
                Aku sayang kamu juga
            </a>
            
            {/* Button: Aku sayang kamu banget */}
            <a href="https://wa.me/6282235594074?text=Aku%20sayang%20kamu%20banget" 
                target="_blank"
                className="block w-full py-4 px-6 bg-rose-500 text-white text-center rounded-full 
                      hover:bg-rose-600 transition-all duration-300 shadow-lg shadow-rose-200
                      text-lg font-medium tracking-wide">
                Aku sayang kamu banget 
            </a>
        </div>
      </div>
    </div>
  );
}
