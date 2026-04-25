import { useState } from "react";
import SearchLogo from "../../../assets/svg/search.svg?react";
import styles from "./SearchMobile.module.scss";
import { fetchMovies } from "../../../API/movies";
import type { IMovie } from "../../../API/schemas";
import { Loader } from "../../Loader/Loader";
import { debounce } from "lodash";
import { formatRuntime } from "../../../utils/formatTime";
import starLogo from "../../../assets/svg/star.svg";
import CloseLogo from "../../../assets/svg/close.svg?react";
import { getRatingClass } from "../../../utils/getRatingClass";
import { Link } from "react-router-dom";
import Overlay from "../../Overlay/Overlay";

const Search = () => {
    const [component, setComponent] = useState(false)
    const [search, setSearch] = useState('')
    const [movies, setMovies] = useState<IMovie[]>([])
    const [searchResult, setSearchResult] = useState(false)
    const [loading, setLoading] = useState(false)

    const debouncedSearch = debounce(async (value: string) => {
        setLoading(true);
        try {
            const response = await fetchMovies({ title: value, count: 5 });
            setMovies(response);
            setSearchResult(true);
        } catch (error) {
            console.error("Ошибка поиска:", error);
            setMovies([]);
        } finally {
            setLoading(false);
        }
    }, 500);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSearch(value)
        if (value.length > 0) {
            debouncedSearch(value);
        } else {
            setSearchResult(false);
            setMovies([]);
            setLoading(false);
            debouncedSearch.cancel();
        }
    };

    const HandleSearchClose = () => {
        setSearch('')
        setComponent(false)
        setSearchResult(false)
    }

    return (
        <div className={styles.search}>
            <button className={styles.search__open} type="button"
                onClick={() => setComponent(true)}><SearchLogo className={styles["search__open-icon"]} /></button>
            {(component &&
                <div className={styles.search__form}>
                    <Overlay onClose={() => HandleSearchClose()}>
                        <SearchLogo className={styles["search__icon"]} />
                        <input
                            className={styles.search__field}
                            type="text"
                            id="search-films"
                            placeholder="Поиск"
                            value={search}
                            onChange={handleSearch}
                            onBlur={() => setTimeout(() => HandleSearchClose(), 100)}
                        />
                        {searchResult && movies.length > 0 && (
                            <button className={styles.search__close} type="button" onClick={() => HandleSearchClose()}><CloseLogo /></button>
                        )}
                    </Overlay>
                </div>)}
            {loading && (
                <Loader />
            )}
            {searchResult && movies.length > 0 && (
                <div className={styles.search__result}>
                    <ul className={styles.search__list}>
                        {movies.map(movie => (
                            <li key={movie.id}>
                                <Link className={styles.search__link} to={`/movie/${movie.id}`} onClick={() => setTimeout(() => HandleSearchClose(), 100)}>
                                    <img className={styles.search__img} src={movie.posterUrl} alt='изображение фильма' />
                                    <div className={styles.search__inner}>                                <div className={styles.search__metrics}>
                                        <span
                                            className={`${styles.search__rating} ${styles[`search__rating--${getRatingClass(movie.tmdbRating)}`]}`}
                                        >
                                            <img
                                                src={starLogo}
                                                alt="Изображение звезды"
                                                width="10"
                                                height="10"
                                            />
                                            {movie.tmdbRating?.toLocaleString("ru-RU") || "N/A"}
                                        </span>
                                        <span className={styles.search__text}>{movie.releaseYear}</span>
                                        <span className={styles.search__text}>{movie.genres?.[0] || "Unknown"}</span>
                                        <span className={styles.search__text}>
                                            {formatRuntime(movie.runtime)}
                                        </span>
                                    </div>
                                        <p className={styles.search__title}>{movie.title}</p></div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )
            }
        </div >
    )
}

export default Search