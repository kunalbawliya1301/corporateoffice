'use client';

import React, { useEffect, useState, useRef } from 'react';

interface StatCounterProps {
  value: number;
  duration?: number; // in ms
  suffix?: string;
}

export default function StatCounter({ value, duration = 2000, suffix = '' }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalSteps = 60;
    const increment = end / totalSteps;
    const stepTime = duration / totalSteps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  return (
    <span ref={elementRef} className="font-bold tracking-tight">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
