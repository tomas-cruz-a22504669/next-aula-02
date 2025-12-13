"use client";

import React, { useState, useEffect } from "react";
import useSWR from "swr";
import { Spinner } from "@heroui/react";
import ProductCard from "@/components/ProductCard/ProductCard";
import { Product } from "@/models/interfaces";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao carregar dados da API");
  return res.json();
};

export default function ProdutosPage() {
  const { data, error, isLoading } = useSWR<Product[]>(
    "https://deisishop.pythonanywhere.com/products/",
    fetcher
  );

  // estado para guardar a pesquisa
  const [search, setSearch] = useState("");
  // estado para guardar a opção de ordenação
  const [sortOrder, setSortOrder] = useState("default");
  // estado para guardar a lista filtrada
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  
  // estado do Carrinho
  const [cart, setCart] = useState<Product[]>([]);

  // estados para a compra
  const [isStudent, setIsStudent] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [buyMessage, setBuyMessage] = useState("");

  // carregar carrinho da localStorage ao iniciar
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // funçao para adicionar ao carrinho
  const addToCart = (product: Product) => {
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // funçao para remover do carrinho
  const removeFromCart = (indexToRemove: number) => {
    const newCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  // funçao para comprar
  const buy = () => {
    fetch("https://deisishop.pythonanywhere.com/buy", {
        method: "POST",
        body: JSON.stringify({
            products: cart.map(product => product.id),
            name: "",
            student: isStudent,
            coupon: coupon
        }),
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(response.statusText);
        }
        return response.json();
    })
    .then(response => {
        setCart([]);
        localStorage.setItem("cart", JSON.stringify([]));
        setBuyMessage(response.message); // guarda a mensagem da API
    })
    .catch(() => {
        setBuyMessage("Erro ao comprar");
    });
  };

  // useEffect para atualizar filteredData quando search, sortOrder ou data mudam
  useEffect(() => {
    // so executa se houver dados
    if (data) {
      // filtramos
      let result = data.filter((product) => {
        const productTitleLower = product.title.toLowerCase();
        const searchLower = search.toLowerCase();
        return productTitleLower.includes(searchLower);
      });

      // ordenamos baseado na escolha
      switch (sortOrder) {
        case "price-asc":
          result.sort((a, b) => a.price - b.price)
          break;
        case "price-desc":
          result.sort((a, b) => b.price - a.price)
          break;
        case "name-asc":
          result.sort((a, b) => a.title.localeCompare(b.title))
          break;
        default:
          result.sort((a, b) => a.id - b.id)
          break;
      }

      setFilteredData(result);
    }
  }, [search, data, sortOrder])

  if (error)
    return (
      <p className="text-red-500 text-center text-xl mt-10">
        Erro ao carregar produtos.
      </p>
    );

  if (isLoading)
    return (
      <div className="flex justify-center mt-10">
        <Spinner size="lg" />
      </div>
    );

  return (
    <div className="p-8 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6 text-center text-gray-700">
        DEISI Shop
      </h1>

      {/* Container de Pesquisa e Ordenação */}
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl mb-8">
        {/* input da Pesquisa */}
        <input
          type="text"
          placeholder="Pesquisar produto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
        />

        {/* select de Ordenaçao */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-white"
        >
          <option value="default">Ordenar por...</option>
          <option value="price-asc">Preço: Menor para Maior</option>
          <option value="price-desc">Preço: Maior para Menor</option>
          <option value="name-asc">Nome: A - Z</option>
        </select>
      </div>

      {/* lista de produtos da Loja */}
      <h2 className="text-2xl font-bold mb-4 self-start">Lista de Produtos</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full mb-12 text-white-800">
        {filteredData.map((p) => (
          <ProductCard 
            key={p.id} 
            {...p} 
            onAdd={addToCart} // passamos a funçao de adicionar
          />
        ))}

        {/* mensagem caso não encontre nada */}
        {filteredData.length === 0 && data && (
          <p className="col-span-full text-center text-gray-500">
            Nenhum produto encontrado.
          </p>
        )}
      </div>

      {/* secçao do Carrinho */}
      <div className="w-full bg-slate-100 p-6 rounded-xl shadow-inner mt-8">
         <h2 className="text-3xl font-bold mb-4 text-blue-300">Carrinho</h2>
         
         {cart.length === 0 ? (
             <p className="text-gray-500">O carrinho está vazio.</p>
         ) : (
             <>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full">
                    {cart.map((p, index) => (
                        <ProductCard 
                            key={`${p.id}-${index}`} // key unica com index para permitir duplicados
                            {...p} 
                            onRemove={() => removeFromCart(index)} // passamos a funçao de remover
                        />
                    ))}
                </div>
                
                <div className="mt-6 border-t pt-4 flex flex-col gap-4 items-end">
                    <p className="text-2xl font-bold text-blue-600">
                        Total: {cart.reduce((total, item) => total + Number(item.price), 0).toFixed(2)} €
                    </p>

                    {/* Checkbox estudante */}
                    <label className="flex items-center gap-2">
                        <span className="text-gray-700">Estudante DEISI?</span>
                        <input 
                            type="checkbox" 
                            checked={isStudent}
                            onChange={(e) => setIsStudent(e.target.checked)}
                            className="w-5 h-5"
                        />
                    </label>

                    {/* input cupao */}
                    <input 
                        type="text" 
                        placeholder="Insira o seu cupão"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="p-2 border border-gray-300 rounded max-w-xs w-full text-gray-600"
                    />

                    <button 
                        onClick={buy}
                        className="mt-2 bg-green-500 text-white px-6 py-2 rounded font-bold hover:bg-green-600"
                    >
                        Comprar
                    </button>
                </div>

                {/* mensagem da compra */}
                {buyMessage && (
                    <div className="mt-4 p-3 bg-white border border-blue-200 rounded text-center text-blue-800 font-semibold">
                        {buyMessage}
                    </div>
                )}
             </>
         )}
      </div>

    </div>
  );
}