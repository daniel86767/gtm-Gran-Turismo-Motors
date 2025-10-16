import { Span } from 'next/dist/trace'
import  styles  from './Header.module.css'
import Link from 'next/link'

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href='/'>
                    <span className={styles.logo1}>G</span>
                    <span className={styles.logo2}>T</span>
                    <span className={styles.logo3}>M</span>
                </Link>
            </div>
            {/*busca */}
            <div className={styles.searchBar}>
                <input type='text' placeholder='"busca seu veiculo"' />
                <div className={styles.location}>
                    <button className={styles.searchBtn}>
                        <iosearch size={20} />
                    </button>
                </div>
            </div>

            {/*menu*/}
            <nav className={styles.navbar}>
                <ul>
                    <li>
                        <Link href='/signin' className={styles.loginBtn}>
                            entrar
                        </Link>
                    </li>
                    <li>
                        <Link href='/signin' className={styles.anunciarBtn}>
                            anunciar grátis
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}