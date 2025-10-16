import'./page.module.css'
import Link from'next/link'

export default function Home (){
  return(
    <div>
      <main>
        <h1>página inicial</h1>
        <Link href='/about'>sobre</Link>
      </main>
    </div>

  )
}