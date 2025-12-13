import Link from "next/link";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

export default function Tecnologia({ title, description, index }: any) {
  return (
    <div className="flex flex-col gap-2 p-4 rounded shadow bg-white">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p>{description}</p>

      <ContadorPersonalizado title={title} />

      <Link
        href={`/tecnologia/${index}`}
        className="text-blue-600 underline"
      >
        Ver mais detalhes
      </Link>
    </div>
  );
}
