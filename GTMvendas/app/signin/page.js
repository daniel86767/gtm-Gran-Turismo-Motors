import styles from './signin.module.css'
import { ImFacebook2 } from "react-icons/im";
import { IoLogoGoogle } from "react-icons/io";

export default function Signin() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2>entre na sua conta e negocie com segurança!</h2>
                <p>acesse e aproveite uma experiência segura dentro da GTM</p>
                <div className={styles.socialLogin}>
                    <button className={styles.google}>
                        <IoLogoGoogle size={24} />
                    </button>
                    <button className={styles.facebook}>
                        <ImFacebook2 size={24} />
                    </button>
                </div>
            </div>
            <div className={styles.divider}>
                <span>ou conect com</span>
            </div>

            <label htmlFor='email'>gmail</label>
            <input type='email' id='email' placeholder='digite o seu e-mail' />

            <button className={styles.loginBnt}>acessar</button>
            <p className={styles.register}>
                não tem uma conta? <a href='#'>cadastre-se</a>
            </p>

            <p className={styles.terms}>
                ao continuar, você concorda com nossos <a href='#'>termos de serviços</a> e a <a href='#'>política de privicidade</a> da GTM e seus parceiros , em receber comunicações da GTM.
            </p>
        </div>
    )
}