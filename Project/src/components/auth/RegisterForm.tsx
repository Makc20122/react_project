import { register } from "../../API/auth"
import type { IRegisterData } from "../../API/schemas"
import Input from "../Input/Input"
import styles from './Auth.module.scss'
import EmailIcon from '../../assets/svg/auth/email.svg?react'
import ProfileIcon from '../../assets/svg/auth/profile.svg?react'
import KeyIcon from '../../assets/svg/auth/key.svg?react'
import { useState } from "react"

const RegisterForm = ({ onSwitchToLogin }: { onSwitchToLogin: () => void }) => {
    const [isSuccess, setIsSuccess] = useState(false)
    const [errors, setErrors] = useState<{ [key: string]: string }>({})

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget

        const formData = new FormData(e.currentTarget)

        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const name = formData.get('name') as string
        const surname = formData.get('surname') as string
        const confirmPassword = formData.get('confirm-password') as string

        const newErrors: { [key: string]: string } = {};

        if (!email) newErrors.email = 'Введите email';
        if (!name) newErrors.name = 'Введите имя';
        if (!surname) newErrors.surname = 'Введите фамилию';
        if (!password) newErrors.password = 'Введите пароль';
        if (password !== confirmPassword) newErrors['confirm-password'] = 'Пароли не совпадают';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const registerData: IRegisterData = { email, password, name, surname };


        try {
            const response = await register(registerData)
            if (response.success === true) {
                form.reset()
                setIsSuccess(true)
            }
        } catch (error) {
            console.error('Ошибка регистрации', error);
        }
    }
    if (isSuccess) {
        return (
            <div className={styles.auth__success}>
                <p className={styles.auth__title}>Регистрация завершена</p>
                <span className={styles.auth__text}>Используйте вашу электронную почту для входа</span>
                <button className={styles.auth__btn} onClick={onSwitchToLogin} type="button">Войти</button>
            </div>
        )
    }
    return (
        <form className={styles.auth__form} onSubmit={handleFormSubmit}>
            <span className={styles.auth__title}>Регистрация</span>
            <div className={styles.auth__inputs}>
                <Input id="email" name="email" type="email" placeholder="Электронная почта" logo={<EmailIcon />} error={errors.email} />
                <Input id="name" name="name" type="text" placeholder="Имя" logo={<ProfileIcon />} error={errors.name} />
                <Input id="surname" name="surname" type="text" placeholder="Фамилия" logo={<ProfileIcon />} error={errors.surname} />
                <Input id="password" name="password" type="password" placeholder="Пароль" logo={<KeyIcon />} error={errors.password} />
                <Input id="confirm-password" name="confirm-password" type="password" placeholder="Подтвердите пароль" logo={<KeyIcon />} error={errors['confirm-password']} />
            </div>
            <button className={styles.auth__btn} type="submit">Создать аккаунт</button>
            <button className={styles.auth__link} type="button" onClick={onSwitchToLogin}>У меня есть пароль</button>
        </form>
    )
}

export default RegisterForm