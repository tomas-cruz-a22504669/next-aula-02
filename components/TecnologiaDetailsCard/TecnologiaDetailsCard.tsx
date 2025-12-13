import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
  title: string;
  description: string;
  rating: number;
}

export default function TecnologiaDetailsCard({ title, description, rating }: TecnologiaDetailsCardProps) {
  return (
    <div className="bg-gray-900 text-white p-6 rounded-xl shadow-lg w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="mb-4">{description}</p>

      <p className="mb-4 font-semibold">Rating: ⭐ {rating}</p>

      <ContadorPersonalizado title={title} />
    </div>
  );
}
