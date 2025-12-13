import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaCardProps {
  title: string;
  image: string;
}

export default function TecnologiaCard({ title, image }: TecnologiaCardProps) {
  return (
    <div className="w-60 h-72 bg-gray-800 text-white rounded-xl p-4 flex flex-col items-center justify-between shadow-lg">
      <h3 className="text-lg font-bold">{title}</h3>

      <img src={image} alt={title} className="w-24 h-24 object-contain" />

      <ContadorPersonalizado title={title} />
    </div>
  );
}
