import type { IMovie } from "../../API/schemas"
import { Container } from "../Container/Container"
import styles from "./FilmDescription.module.scss"

interface DescProps {
    movie: IMovie
}
const FilmDescription = ({ movie }: DescProps) => {
    const properties = [
        { id: 1, label: "Язык оригинала", value: movie.language },
        { id: 2, label: "Бюджет", value: movie.budget },
        { id: 3, label: "Выручка", value: movie.revenue },
        { id: 4, label: "Режиссёр", value: movie.director },
        { id: 5, label: "Продакшен", value: movie.production },
        { id: 6, label: "Награды", value: movie.awardsSummary },
    ]
    return (
        <section className={styles.description}>
            <Container>
                <h2 className={styles.description__title}>О фильме</h2>
                <ul className={styles.description__list}>
                    {properties.map((e) => (
                        e.value && (
                            <li key={e.id} className={styles.description__item}>
                                <span className={styles.description__label}>{e.label}</span>
                                <span className={styles.description__value}>{e.value}</span>
                            </li>)
                    ))}
                </ul>
            </Container>
        </section >
    )
}

export default FilmDescription