import Link from 'next/link'

export default function Header() {
    return (
        <header className="flex flex-col items-center">
            <h1>React ❤️ Next.js</h1>
            <nav className="flex gap-4">
                <Link href="/" className="hover:underline">Intro</Link>
                <Link href="/sobre" className="hover:underline">Sobre</Link>
                 <Link href="/projetos" className="hover:underline">Projetos</Link>
                 <Link href="/tecnologia" className="hover:underline">tecnologia</Link>
                  <Link href="/caracteristicas" className="hover:underline">caracteristicas</Link>
                 <Link href="/contador" className="hover:underline">Contador</Link>
                 <Link href="/input" className="hover:underline">Input</Link>
                 <Link href="/produtos" className="hover:underline">Produtos</Link>
                  <Link href="/estudo" className="hover:underline">estudo</Link>
            </nav>
        </header>
    )
}
