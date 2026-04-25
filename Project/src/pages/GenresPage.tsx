import { useEffect, useState } from "react";
import { fetchGenres } from "../API/movies";
import { Loader } from "../components/Loader/Loader";
import Genres from "../components/Genres/Genres";
import { useGenresWithImages } from "../hooks/useGenresWithImages";

export const GenresPage = () => {
    const [genres, setGenres] = useState<string[]>([])
    const [loading, setLoadingGenres] = useState(true)

    useEffect(() => {
        fetchGenres()
            .then(setGenres)
            .catch(error => console.error("Ошибка загрузки жанров:", error))
            .finally(() => setLoadingGenres(false))
    }, [])

    const { genresWithImages, loading: loadingImages } = useGenresWithImages(genres);

    if (loading) {
        return <Loader />
    }

    return <Genres genresWithImages={genresWithImages} loading={loadingImages} />
};
