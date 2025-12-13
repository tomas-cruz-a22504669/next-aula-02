"use client";

import { useEffect, useState } from "react";

interface ContadorPersonalizadoProps {
  title: string; // título da tecnologia
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  const storageKey = `likes-${title}`;
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    const storedLikes = localStorage.getItem(storageKey);
    if (storedLikes) {
      setLikes(Number(storedLikes));
    }
  }, [storageKey]);

  const incrementar = () => {
    const novoValor = likes + 1;
    setLikes(novoValor);
    localStorage.setItem(storageKey, String(novoValor));
  };

  return (
    <button
      onClick={incrementar}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
    >
      👍 {likes}
    </button>
  );
}
