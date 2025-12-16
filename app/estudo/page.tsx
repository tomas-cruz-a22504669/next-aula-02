'use client'

import { useState, useEffect } from "react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function estudoPage(){

    const [tipo, setTipo] = useState('general')
    const [anedotasFiltradas, setAnedotasFiltradas] = useState([])

    const {data, isLoading, error} = useSWR('https://official-joke-api.appspot.com/jokes/ten',fetcher)

    useEffect(() =>{
        if(data){
            const resultado = data.filter((joke: any) => joke.type === tipo)
            setAnedotasFiltradas(resultado)
        }
    }), [data, tipo]

    if(isLoading){ return <p>a carregar...</p>}

    if(error){ return <p>erro ao carregar</p>}

    return(
        <div>
            <p>Anedotas: {tipo}</p>

            <div>
                <button onClick={() =>{ setTipo('general')}}>
                    general
                </button>

                <button onClick={() => { setTipo('programming')}}>
                    programming
                </button>
            </div>

            {anedotasFiltradas.map((joke) =>(
                <div>
                    <p>setup: {joke.setup}</p>
                    <p>punchline: {joke.punchline}</p>
                </div>
            ))}

        </div>
    )
}