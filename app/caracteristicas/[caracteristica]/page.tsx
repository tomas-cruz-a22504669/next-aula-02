import Link from "next/link";

interface CaracteristicaPageProps {
  params: {
    caracteristica: string;
  }
}

export default function CaracteristicaPage({ params }: CaracteristicaPageProps) {
  const { caracteristica } = params;

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6">
      <h1 className="text-3xl font-bold">{caracteristica}</h1>

      <Link 
        href="/caracteristicas"
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >
        Voltar
      </Link>
    </div>
  );
}
