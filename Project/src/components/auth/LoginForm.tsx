import Input from "../Input/Input"
import styles from './Auth.module.scss'
import EmailIcon from '../../assets/svg/auth/email.svg?react'
import KeyIcon from '../../assets/svg/auth/key.svg?react'
import type { IAuthInfo } from "../../API/schemas"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "../../store"
import { checkAuth, loginUser } from "../../store/userSlice"
import { closeAuth } from "../../store/modalSlice"
import { useState } from "react"

const LoginForm = ({ onSwitchToRegister }: { onSwitchToRegister: () => void }) => {
    const [errors, setErrors] = useState<{ [key: string]: string }>({})
    const dispatch = useDispatch<AppDispatch>()
    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(e.currentTarget)

        const email = formData.get('email') as string
        const password = formData.get('password') as string

        const newErrors: { [key: string]: string } = {};
        if (!email) newErrors.email = 'Введите email';
        if (!password) newErrors.password = 'Введите пароль';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const loginData: IAuthInfo = { email, password };

        try {
            await dispatch(loginUser(loginData)).unwrap()
            form.reset()
            dispatch(checkAuth())
            dispatch(closeAuth())
        } catch (error) {
            console.error('Ошибка входа', error);
        }
    }
    return (
        <form className={styles.auth__form} onSubmit={handleFormSubmit}>
            <div className={styles.auth__inputs}>
                <Input id="email" type="email" name="email" placeholder="Электронная почта" logo={<EmailIcon />} autoComplete="email" error={errors.email} />
                <Input id="password" type="password" name="password" placeholder="Пароль" logo={<KeyIcon />} autoComplete="current-password" error={errors.password} />
            </div>
            <button className={styles.auth__btn} type="submit">Войти</button>
            <button className={styles.auth__link} type="button" onClick={onSwitchToRegister}>Регистрация</button>
        </form>
    )
}

export default LoginForm