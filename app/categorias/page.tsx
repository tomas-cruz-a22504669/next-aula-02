"use client";

import Link from "next/link";
import { useApi } from "@/hooks/useApi";

export default function CategoriasPage() {
  const { data: categorias, isLoading, error } = useApi(
    "https://deisishop.pythonanywhere.com/categories"
  );

  if (isLoading) return <p>A carregar categorias...</p>;
  if (error) return <p>Erro ao carregar categorias.</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Categorias</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {categorias.map((c: any) => (
          <Link
            key={c.id}
            href={`/categorias/${c.id}`}
            className="bg-white p-4 rounded shadow hover:scale-105 transition"
          >
            <img
              src={c.logo}
              alt={c.name}
              className="w-full h-28 object-contain mx-auto"
            />
            <h3 className="text-center mt-2 font-semibold">{c.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
