import { useEffect, useState } from "react"
import { fetchTop10Movies } from "../../API/movies";
import type { IMovie } from "../../API/schemas";
import { Loader } from "../Loader/Loader";
import styles from "./Top10.module.scss"
import { Link } from "react-router-dom";
import { Container } from "../Container/Container";
import getYoutubeId from "../../utils/getYoutubeId";

const Top10 = () => {
    const [movies, setMovies] = useState<IMovie[] | null>(null)
    const [loading, setLoading] = useState(true)

    const loadTop10Movies = async () => {
        try {
            setLoading(true);
            const data = await fetchTop10Movies();
            setMovies(data);
        } catch (error) {
            console.error("Ошибка загрузки топ-10 фильмов:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTop10Movies();
    }, []);

    if (loading) {
        return <Loader />;
    }

    if (!movies) {
        return null;
    }
    return <div className={styles.top10}>
        <Container>
            <h2 className={styles.top10__title}>Топ 10 фильмов</h2>
            <ol className={styles.top10__list}>
                {movies.map((movie) => {

                    // Получаем превью из YouTube, если нет постера
                    const youtubeId = getYoutubeId(movie.trailerUrl)
                    const previewUrl = youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined
                    const imageUrl = movie.posterUrl || previewUrl

                    return (
                        <li key={movie.id} className={styles.top10__item}>
                            <Link
                                to={`/movie/${movie.id}`}
                                className={styles.top10__link}
                            >
                                <img
                                    className={styles.top10__img}
                                    src={imageUrl}
                                    alt={movie.title}
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </Container>
    </div>
}


export default Top10