interface OrgulhoProsps{
    nome: string
    link: string
}

export default function Orgulho({nome, link}: OrgulhoProsps){
    return ( 
        <div className = "bg-pink-300 hover:bg-pink-500 p-2">
        <p>o meu orgulho e o {nome}, que esta disponivel aqui: {link}</p>
        </div>
    )
    
}