import Caracteristica from "@/components/Caracteristica/Caracteristica";

const lista = [
  "Rápido",
  "Flexível",
  "Moderno",
  "Escalável"
];

export default function CaracteristicasPage() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <h1 className="text-2xl font-semibold">Características</h1>

      {lista.map((item, index) => (
        <Caracteristica 
          key={index}
          caracteristica={item}
        />
      ))}
    </div>
  );
}
