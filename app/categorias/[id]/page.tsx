"use client";

import { useApi } from "@/hooks/useApi";
import Link from "next/link";

export default function CategoriaPage({ params }: any) {
  const { id } = params;

  const { data: categoria, isLoading } = useApi(
    `https://deisishop.pythonanywhere.com/categories/${id}`
  );

  const { data: produtos } = useApi(
    `https://deisishop.pythonanywhere.com/products?category=${id}`
  );

  if (isLoading || !categoria) return <p>A carregar...</p>;

  return (
    <div className="p-6">
      <a href="/categorias" className="underline text-blue-600">← Voltar</a>

      <h1 className="text-3xl font-bold mt-4 mb-6">
        {categoria.name}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {produtos?.map((p: any) => (
          <Link
            key={p.id}
            href={`/produtos/${p.id}`}
            className="bg-white p-4 rounded shadow hover:scale-105 transition"
          >
            <img src={p.image} className="w-full h-40 object-contain" />
            <h3 className="mt-3">{p.name}</h3>
            <p className="text-gray-600">{p.price} €</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
