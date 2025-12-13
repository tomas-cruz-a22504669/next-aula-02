"use client";
import Link from 'next/link'

import { Product } from "@/models/interfaces";
import { Card, CardHeader, CardBody } from "@heroui/react";
import Image from "next/image";

interface ProductCardProps extends Product {
    onAdd?: (product: Product) => void;
    onRemove?: () => void;
}

export default function ProductCard({ 
    id, title, image, price, description, category, rating, // propriedades do produto
    onAdd, onRemove 
}: ProductCardProps) {

  return (
    <Card
      isHoverable
      className="p-4 shadow-md w-full max-w-sm mx-auto bg-yellow-300"
    >
      <CardHeader className="flex flex-col items-center">
        <Image
          src={"https://deisishop.pythonanywhere.com"+image}
          alt={title}
          width={180}
          height={180}
          className="object-contain"
        />
        <h3 className="text-lg font-semibold text-center mt-3 ">{title}</h3>
      </CardHeader>

      <CardBody>
        <p className="text-blue-600 font-semibold text-center">{price} €</p>
        <div className="flex justify-center gap-2 mt-2">
            
            <Link href={`/produtos/${id}`}>
                <button className="text-white bg-blue-600 px-4 py-1 rounded hover:bg-blue-700">
                    +info
                </button>
            </Link>

            {/* botao de adicionar (so aparece na loja) */}
            {onAdd && (
                <button 
                    className="text-gray-600 bg-white px-4 py-1 rounded hover:bg-gray-100"
                    onClick={() => onAdd({ id, title, image, price, description, category, rating })}
                >
                    Adicionar
                </button>
            )}

            {/* botao de remover(so aparece no carrinho) */}
            {onRemove && (
                <button 
                    className="text-white bg-red-500 px-4 py-1 rounded hover:bg-red-600"
                    onClick={onRemove}
                >
                    Remover
                </button>
            )}

        </div>
      </CardBody>
    </Card>
  );
}