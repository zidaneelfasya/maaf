"use client";
import React, { useEffect, useState } from "react";
import { Dancing_Script } from "next/font/google";

const dancingScript = Dancing_Script({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [localFinished, setLocalFinished] = useState(false);

  // Daftar gambar yang sama dengan di ApologyContent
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

  useEffect(() => {
    let loadedCount = 0;
    const total = images.length;
    
    // Fungsi untuk update progress
    const updateProgress = () => {
        loadedCount++;
        const percent = Math.floor((loadedCount / total) * 100);
        setProgress(percent);
        
        if (loadedCount >= total) {
            // Semua selesai
            setTimeout(() => {
                setLocalFinished(true);
                // Beri waktu untuk animasi fade out di CSS sebelum unmount parent
                setTimeout(onComplete, 800); 
            }, 500);
        }
    };

    // Preload setiap gambar
    images.forEach((src) => {
        const img = new Image();
        img.src = src;
        img.onload = updateProgress;
        img.onerror = updateProgress; // Tetap lanjut meski error
    });
    
    // Safety fallback jika ada gambar yang hang (max 15 detik)
    const timeout = setTimeout(() => {
         if (loadedCount < total) {
             setLocalFinished(true);
             setTimeout(onComplete, 800);
         }
    }, 15000); 

    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div 
        className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-pink-200 transition-opacity duration-700 ${localFinished ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
        <div className="relative mb-6">
            <div className="w-20 h-20 border-4 border-pink-900/30 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
        
        <h2 className={`${dancingScript.className} text-3xl animate-pulse mb-2`}>
            Menyiapkan Kenangan...
        </h2>
        
        <div className="w-64 h-2 bg-pink-900/30 rounded-full overflow-hidden mt-4">
            <div 
                className="h-full bg-pink-400 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
        <p className="mt-2 text-sm text-pink-200/50">{progress}%</p>
    </div>
  );
}
