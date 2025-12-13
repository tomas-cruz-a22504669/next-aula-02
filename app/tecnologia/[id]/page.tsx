import Tecnologias from "@/data/Tecnologias.json";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";
import Link from "next/link";

interface TecnologiaPageProps {
  params: {
    id: string;
  };
}

export default function TecnologiaPage({ params }: TecnologiaPageProps) {
  const index = Number(params.id);
  const tecnologia = Tecnologias[index];

  // caso o index não exista
  if (!tecnologia) {
    return <p>Tecnologia não encontrada.</p>;
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">{tecnologia.title}</h1>

      <TecnologiaDetailsCard
        title={tecnologia.title}
        description={tecnologia.description}
        rating={tecnologia.rating}
        image={tecnologia.image}
      />

      <Link
        href="/tecnologias"
        className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
      >
        Voltar
      </Link>
    </div>
  );
}
