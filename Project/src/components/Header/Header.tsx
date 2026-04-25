import { Link } from "react-router-dom";
import mainImg from "./../../assets/img/main.png";
import MainText from "../../assets/svg/main-text.svg?react";
import styles from "./Header.module.scss";
import { Container } from "../Container/Container";
import Search from "../Search/Search";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from '../../store';
import { openAuth } from "../../store/modalSlice";
import GenresLogo from "../../assets/svg/genres.svg?react"
import ProfileLogo from "../../assets/svg/auth/profile.svg?react"
import SearchMobile from "../Search/SearchMobile/SearchMobile";

export const Header = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state: RootState) => state.user)
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.header__inner}>
          <Link className={styles.header__logo} to="/">
            <img
              className={styles['header__logo-main']}
              src={mainImg}
              alt="Изображение Маруси"
            />
            <MainText
              className={styles["header__logo-text"]}
              height="21"
              width="100"
            />
          </Link>
          <div className={styles.header__nav}>
            <Link to="/" className={styles.header__link}>
              <span className={styles['header__link-text']}>Главная</span>
            </Link>
            <Link to="/genres" className={styles.header__link}>
              <span className={styles['header__link-text']}>Жанры</span>
              <GenresLogo className={styles['header__link-logo']} />
            </Link>
            <Search />
            <SearchMobile />
          </div>
          {user ? (
            <Link className={styles['header__link']} to="/profile">
              <span className={styles['header__link-text']}>{user.name}</span>
              <ProfileLogo className={styles['header__link-logo']} /></Link>
          ) : (<button onClick={() => dispatch(openAuth())} className={styles.header__link}>
            <span className={styles['header__link-text']}>Войти</span>
            <ProfileLogo className={styles['header__link-logo']} /></button>)}
        </div>
      </Container>
    </header>
  );
};
