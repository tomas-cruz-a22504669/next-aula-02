"use client";

import useSWR from "swr";
import { useParams } from "next/navigation";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao carregar dados da API");
  return res.json();
};


export default function ProdutoPage() {
  const { id } = useParams();

  const url = `https://deisishop.pythonanywhere.com/products/${id}`
  const { data: produto, isLoading, error } = useSWR(url, fetcher);

  if (isLoading) return <p>A carregar produto...</p>;
  if (error) return <p>Erro ao carregar produto.</p>;
  if (!produto) return <p>Produto não encontrado.</p>;


  return (
    <div className="p-6 max-w-xl mx-auto">


      <a href="/produtos" className="underline text-blue-600">← Voltar</a>

      <h1 className="text-3xl font-bold mt-4">{produto.name}</h1>

      <img
        src={produto.image}
        alt={produto.name}
        className="w-full object-contain mt-4 rounded shadow"
      />

      <p className="mt-4 text-gray-800">{produto.description}</p>
      <p className="text-2xl font-bold mt-4 text-blue-600">{produto.price} €</p>
    </div>
  );
}
