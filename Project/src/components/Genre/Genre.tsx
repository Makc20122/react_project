import { useCallback, useEffect, useState } from "react"
import { fetchMovies } from "../../API/movies"
import { Link, useParams } from "react-router-dom"
import type { IMovie } from "../../API/schemas"
import { Loader } from "../Loader/Loader"
import styles from "./Genre.module.scss"
import { Container } from "../Container/Container"
import ArrowLeftLogo from "../../assets/svg/arrow-left.svg?react"

const Genre = () => {
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(0)
    const { genre } = useParams<{ genre: string }>()
    const [movies, setMovies] = useState<IMovie[]>([]);

    const loadMovies = useCallback(async (pageNum: number, isFirstLoad: boolean) => {
        try {
            const data = await fetchMovies({ genre, count: 10, page: pageNum })
            setMovies(prevMovies => {
                if (!isFirstLoad) {
                    return [...prevMovies, ...data]
                } else {
                    return data
                }
            })

            setHasMore(data.length === 10)
            setPage(pageNum)
        } catch (error) {
            console.error('Ошибка:', error);

        } finally {
            if (isFirstLoad) {
                setLoading(false)
            } else {
                setLoadingMore(false)
            }
        }

    }, [genre])
    useEffect(() => {
        loadMovies(0, true)
    }, [genre, loadMovies])

    if (loading) {
        return <Loader />
    }

    return (
        <div className={styles.movie}>
            <Container>
                <Link className={styles.movie__back} to={'/genres'}>
                    <ArrowLeftLogo className={styles.movie__arrow} />
                    <h1 className={styles.movie__title}>{genre}</h1>
                </Link>
                <ul className={styles.movie__list}>
                    {movies.map((movie) => (
                        <li key={movie.id} className={styles.movie__item}>
                            <Link
                                to={`/movie/${movie.id}`}
                                className={styles.movie__link}
                            >
                                <img className={styles.movie__img} src={movie.posterUrl} alt={movie.title} />
                            </Link>
                        </li>
                    ))}
                </ul>
                {hasMore && (
                    <button className={styles.movie__btn} onClick={() => loadMovies(page + 1, false)} disabled={loadingMore} type="button">Показать ещё</button>)}
            </Container>
        </div>
    )
}
export default Genre