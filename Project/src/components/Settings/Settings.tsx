import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../../store"
import { logoutUser } from "../../store/userSlice"
import { useNavigate } from "react-router-dom"
import styles from "./Settings.module.scss"
import { Container } from "../Container/Container"
import ProfileNav from "../Profile/ProfileNav"
import EmailLogo from "../../assets/svg/auth/email.svg?react"

const Settings = () => {
    const { user } = useSelector((state: RootState) => state.user)
    const dispatch = useDispatch<AppDispatch>()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await dispatch(logoutUser())
        navigate('/')
    }

    const initials = `${user?.name[0]}${user?.surname[0]}`

    return (
        <section className={styles.settings}>
            <Container>
                <ProfileNav />
                <ul className={styles.settings__list}>
                    <li className={styles.settings__item}>
                        <div className={styles.settings__img}>
                            <span className={styles.settings__initials}>{initials}</span>
                        </div>
                        <div className={styles.settings__text}>
                            <span className={styles.settings__label}>Имя Фамилия</span>
                            <span className={styles.settings__value}>{`${user?.surname} ${user?.name}`}</span>
                        </div>
                    </li>
                    <li className={styles.settings__item}>
                        <div className={styles.settings__img}>
                            <EmailLogo className={styles.settings__logo} />
                        </div>
                        <div className={styles.settings__text}>
                            <span className={styles.settings__label}>Электронная почта</span>
                            <span className={styles.settings__value}>{user?.email}</span>
                        </div>
                    </li>
                </ul>
                <button className={styles.settings__btn} type="button" onClick={() => handleLogout()}>Выйти из аккаунта</button>
            </Container>
        </section>
    )
}

export default Settings