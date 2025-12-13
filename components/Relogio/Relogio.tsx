"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  const [hora, setHora] = useState<string>("");

  useEffect(() => {
    const atualizarHora = () => {
      const agora = new Date();
      setHora(
        agora.toLocaleTimeString("pt-PT", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    atualizarHora(); 
    const intervalo = setInterval(atualizarHora, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <span className="font-mono text-sm text-gray-300">
      {hora}
    </span>
  );
}
