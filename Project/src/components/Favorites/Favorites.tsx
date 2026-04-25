import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import type { IMovie } from "../../API/schemas"
import { Loader } from "../Loader/Loader"
import styles from "./Favorites.module.scss"
import { Container } from "../Container/Container"
import { fetchFavorites } from "../../API/favorites"
import getYoutubeId from "../../utils/getYoutubeId"
import ProfileNav from "../Profile/ProfileNav"

const Favorites = () => {
    const [loading, setLoading] = useState(true)
    const [movies, setMovies] = useState<IMovie[]>([]);

    useEffect(() => {
        loadMovies()
    }, [])
    const loadMovies = async () => {
        try {
            const favoriteMovies = await fetchFavorites()
            setMovies(favoriteMovies)
        } catch (error) {
            console.error('Ошибка загрузки избранного', error);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <Loader />
    }

    return (
        <div className={styles.movie}>
            <Container>
                <ProfileNav />
                <ul className={styles.movie__list}>
                    {movies.map((movie) => {

                        // Получаем превью из YouTube, если нет постера
                        const youtubeId = getYoutubeId(movie.trailerUrl)
                        const previewUrl = youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined
                        const imageUrl = movie.posterUrl || previewUrl

                        return (
                            < li key={movie.id} className={styles.movie__item} >
                                <Link
                                    to={`/movie/${movie.id}`}
                                    className={styles.movie__link}
                                >
                                    <img className={styles.movie__img} src={imageUrl} alt={movie.title} />
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </Container>
        </div >
    )
}

export default Favorites