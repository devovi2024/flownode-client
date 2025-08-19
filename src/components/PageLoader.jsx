import { useEffect, useState } from "react";

export default function PageLoader({ loading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) {
      // API response এ complete
      setProgress(100);
      const timeout = setTimeout(() => setProgress(0), 300); // short delay hide
      return () => clearTimeout(timeout);
    }

    let current = 0;
    const interval = setInterval(() => {
      const diff = 100 - current;
      const increment = Math.random() * diff * 0.08; 
      current += increment;
      if (current >= 95) current = 95; 
      setProgress(current);
    }, 100);

    return () => clearInterval(interval);
  }, [loading]);

  if (progress === 0) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50 bg-transparent">
      <div
        className="h-1 bg-blue-500 transition-all duration-100 ease-out"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}
