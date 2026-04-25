import { useState } from "react"
import styles from './Auth.module.scss'
import RegisterForm from "./RegisterForm"
import LoginForm from "./LoginForm"
import CloseIcon from '../../assets/svg/close.svg?react'
import Overlay from "../Overlay/Overlay"
import mainImg from "../../assets/img/main.png";
import MainText from "../../assets/svg/main-text.svg?react";

const AuthModal = ({ closeAuth }: { closeAuth: () => void }) => {
    const [mode, setMode] = useState<'login' | 'register'>('login')
    return (
        <Overlay onClose={() => closeAuth()}>
            <div className={styles.auth}>
                <button className={styles.auth__close} type="button" onClick={() => closeAuth()}><CloseIcon /></button>
                <div className={styles.auth__logo}>
                    <img
                        className={styles.auth__img} src={mainImg}
                        alt="Изображение Маруси"
                    />
                    <MainText
                        className={styles["auth__logo-text"]}
                    />
                </div>
                {mode === 'login' ? (
                    <LoginForm onSwitchToRegister={() => setMode('register')} />
                ) : (<RegisterForm onSwitchToLogin={() => setMode('login')} />)}
            </div>
        </Overlay>
    )
}

export default AuthModal