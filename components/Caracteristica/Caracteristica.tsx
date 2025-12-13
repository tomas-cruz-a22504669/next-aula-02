import Link from "next/link";

interface CaracteristicaProps {
  caracteristica: string;
}

export default function Caracteristica({ caracteristica }: CaracteristicaProps) {
  return (
    <div className="p-4 bg-white rounded shadow w-full flex justify-between items-center">
      <p>{caracteristica}</p>

      <Link 
        href={`/caracteristicas/${caracteristica}`}
        className="text-blue-600 underline"
      >
        Ver mais
      </Link>
    </div>
  );
}
