import { Link } from "react-router-dom"
import styles from "./ProfileNav.module.scss"
import HeartLogo from "../../assets/svg/heart.svg?react"
import ProfileLogo from "../../assets/svg/auth/profile.svg?react"
import useMediaQuery from "../../hooks/useMediaQuery"

const ProfileNav = () => {
    const isMobile = useMediaQuery('(max-width: 767px)');

    return (
        <section className={styles.profile}>
            <h1 className={styles.profile__title}>Мой аккаунт</h1>
            <nav className={styles.profile__nav}>
                <Link className={styles.profile__link} to={'/profile'}> <HeartLogo /> {isMobile ? 'Избранное' : 'Избранные фильмы'}</Link>
                <Link className={styles.profile__link} to={'/profile/settings'}> <ProfileLogo /> {isMobile ? 'Настройки' : 'Настройка аккаунта'}</Link>
            </nav>
        </section>
    )
}

export default ProfileNav