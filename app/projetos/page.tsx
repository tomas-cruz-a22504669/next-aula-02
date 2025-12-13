import DescricaoProjetos from "@/components/DescricaoProjetos/DescricaoProjetos";

export default function ProjetosPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Projetos</h1>

      <DescricaoProjetos />
    </div>
  );
}
