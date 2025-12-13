import Tecnologias from "@/data/Tecnologias.json";
import Tecnologia from "@/components/Tecnologia/Tecnologia";

export default function TecnologiasPage() {
  return (
    <div>
      <h2>{Tecnologias[0].title}</h2>
      <p>{Tecnologias[0].description}</p>

      {Tecnologias.map((tecnologia, index) => (
        <Tecnologia
          key={index}
          title={tecnologia.title}
          description={tecnologia.description}
          index={index}
        />
      ))}
    </div>
  );
}
