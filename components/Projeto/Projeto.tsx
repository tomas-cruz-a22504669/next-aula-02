export default function Projeto({ nome, url }: { nome: string; url: string }) {
  return (
    <p>
      Projeto: <strong>{nome}</strong> —  
      <a 
        href={url} 
        target="_blank"
        className="underline ml-1"
      >
        ver projeto
      </a>
    </p>
  );
}
