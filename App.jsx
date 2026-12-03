import { useState, useEffect } from 'react';
import CoffeeLoader from './mydialog';

export default function App() {
  const [open, setOpen] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => Math.min(100, p + 1));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <CoffeeLoader
      open={open}
      onClose={() => setOpen(false)}
      progress={progress}
    />
  );
}