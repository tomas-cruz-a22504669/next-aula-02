import Projeto from "@/components/Projeto/Projeto";

export default function DescricaoProjetos() {
  return (
    <div className="flex flex-col gap-4">

      <p>
        Aqui encontra alguns dos projetos que desenvolvi no curso.  
        Veja todos os meus projetos no meu portfólio:
        <a 
          href="https://github.com/tomas-cruz-a22504669?tab=repositories" 
          target="_blank"
          className="underline ml-2"
        >
          Meu GitHub Pages
        </a>
      </p>

      {}
      <Projeto
        nome="Loja Online"
        url="https://github.com/tomas-cruz-a22504669/loja-online-web"
      />
      {}
    </div>
  );
}
