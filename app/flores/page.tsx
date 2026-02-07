"use client";
import React, { useState, useEffect } from "react";
import FlowerAnimation from "@/components/FlowerAnimation";
import ApologyContent from "@/components/ApologyContent";
import LoadingScreen from "@/components/LoadingScreen";

export default function FloresPage() {
  const [canScroll, setCanScroll] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleAnimationComplete = () => {
    setCanScroll(true);
  };

  useEffect(() => {
    if (canScroll) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
      
      // Only set safety unlock if not loading
      if (!isLoading) {
        const safetyUnlock = setTimeout(() => {
            setCanScroll(true);
        }, 12000); // 12s safety (animation is around 7s)
        return () => clearTimeout(safetyUnlock);
      }
    }
    
    // Cleanup
    return () => {
        document.body.style.overflow = "auto";
    };
  }, [canScroll, isLoading]);

  return (
    <div className="w-full">
      {/* Preloader Overlay */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Main Content - Only Render FlowerAnimation after loading to ensure timing starts correctly */}
      {!isLoading && (
        <>
            {/* 1. Flower Animation Section - Takes up full first screen */}
            {/* relative allows it to scroll up when canScroll becomes true */}
            <div className="relative h-screen w-full bg-black z-20">
                <FlowerAnimation onAnimationComplete={handleAnimationComplete} />
                
                {/* Hint to scroll, visible only after animation allows it */}
                <div className={`absolute bottom-10 left-0 right-0 text-center transition-opacity duration-1000 ${canScroll ? 'opacity-100' : 'opacity-0'}`}>
                    <p className="text-white/50 text-sm animate-bounce">Scroll ke bawah &darr;</p>
                </div>
            </div>

            {/* 2. Content below */}
            {/* This will naturally sit below the 100vh flower section */}
            <div className="relative z-10 w-full min-h-screen bg-[#fff0f5]">
                <ApologyContent />
            </div>
        </>
      )}
    </div>
  );
}
