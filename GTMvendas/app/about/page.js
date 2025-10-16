import'./about.module.css'
import Link from'next/link'

export default function Home (){
  return(
    <div>
      <main>
        <h1>página Sobre</h1>
        <Link href='/'>volta</Link>
      </main>
    </div>

  )
}