'use client';
import React, { useState, useEffect } from 'react';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState("000:00:00:00");

  useEffect(() => {
    const targetDate = new Date('2026-07-05T00:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft("000:00:00:00");
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      const format = (num: number) => num.toString().padStart(2, '0');
      setTimeLeft(`${days.toString().padStart(3, '0')}:${format(hours)}:${format(minutes)}:${format(seconds)}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white">
      <div className="text-center space-y-8">
        <h1 className="text-5xl font-bold tracking-tighter text-blue-400">JLPT N1 Exam</h1>
        <p className="text-gray-400 text-xl">July 5th, 2026</p>
        
        <div className="grid grid-cols-4 gap-4 text-center mt-12">
          {timeLeft.split(':').map((val, i) => (
            <div key={i} className="bg-gray-800 p-6 rounded-lg border border-gray-700 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <div className="text-6xl font-mono font-bold">{val}</div>
              <div className="text-xs uppercase tracking-widest text-gray-500 mt-2">
                {['Days', 'Hours', 'Mins', 'Secs'][i]}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 space-x-4">
          <button className="px-8 py-3 bg-blue-600 rounded hover:bg-blue-700 transition font-bold">Add Exam</button>
          <button className="px-8 py-3 bg-gray-700 rounded hover:bg-gray-600 transition font-bold">Study Plan</button>
        </div>
      </div>
    </main>
  );
}
