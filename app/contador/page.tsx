'use client'
import { useEffect, useState } from "react"
import { isNumberObject } from "util/types"

export default function Contador() {

    const [count, setcount] = useState(0)
    const [historico, setlista] = useState<number[]>([0])

    document.title="ola"

    useEffect(() => {
        document.title=`${count}`
    }), count

    const corDoCount = 
        count >= 0 && count <= 3 ? "bg-red-500": 
        count >= 4 && count <= 7 ? "bg-yellow-500":
        count >= 8 && count <= 10 ? "bg-green-500":
        "bg-blue-300 p-2 pb-4 mt-6 rounded-xl";
    
    return (
        <section className="bg-blue-300 p-2 pb-4 mt-6 rounded-xl">

            <h2>Contador</h2>
            <p>Contador vai em<span className={corDoCount}> {count} </span>!</p>

            <button
                className="bg-green-500 hover:bg-green-600 active:bg-green-700 hover:pointer text-white font-bold py-2 px-4 mx-2 border border-green-700 rounded"
                onClick = {() => {
                    const novo = count + 1                         
                    setcount(novo)  
                    setlista([... historico, novo])
                }
            }      
            >
                Aumentar
            </button>

             <button
                className="bg-green-500 hover:bg-green-600 active:bg-green-700 hover:pointer text-white font-bold py-2 px-4 mx-2 border border-green-700 rounded"
                onClick = {() => {
                    setcount(count > 0? count -1 : 0)
                    setlista(historico.filter((_, index) => index !== count));
                }
            }
            >
                Diminuir
            </button>

             <button
                className="bg-green-500 hover:bg-green-600 active:bg-green-700 hover:pointer text-white font-bold py-2 px-4 mx-2 border border-green-700 rounded"
                onClick = {() => setcount(0)}
            >
                Reniciar 
            </button>

            <p>lista de numeros:</p>
            <ul>
                {historico.map((numero, index) => (
                    <li key = {index}>{numero} </li>
                ))}

            </ul>
        </section>
    )
}