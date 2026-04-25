import { Link } from "react-router-dom"
import styles from "./Genres.module.scss"
import { Loader } from "../Loader/Loader";
import { Container } from "../Container/Container";

interface GenreWithImage {
    name: string;
    imageUrl: string;
}

interface GenresProps {
    genresWithImages: GenreWithImage[]
    loading?: boolean
}

const Genres = ({ genresWithImages, loading = false }: GenresProps) => {
    if (loading) {
        return <Loader />
    }
    return (
        <div className={styles.genres}>
            <Container>
                <h1 className={styles.genres__title}>Жанры фильмов</h1>
                <ul className={styles.genres__list}>
                    {genresWithImages.map((genre) => (
                        <li className={styles.genres__item} key={genre.name}><Link
                            to={`/genres/${genre.name}`}
                            className={styles.genres__link}
                        >
                            <div className={styles.genres__picture}>                            <img className={styles.genres__img} src={genre.imageUrl} alt={genre.name} /></div>
                            <span className={styles.genres__name}>{genre.name}</span>
                        </Link></li>
                    ))}
                </ul>
            </Container>
        </div>
    )
}

export default Genres