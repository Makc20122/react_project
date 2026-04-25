// hooks/useGenresWithImages.ts
import { useEffect, useState } from "react";
import { fetchMovies } from "../API/movies";

interface GenreWithImage {
    name: string;
    imageUrl: string;
}

export const useGenresWithImages = (genres: string[]) => {
    const [genresWithImages, setGenresWithImages] = useState<GenreWithImage[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchImages = async () => {
            const results = await Promise.all(
                genres.map(async (genre) => {
                    try {
                        //count 10 и page 3 чтобы фильмы не повторялись и без фильтрации
                        const movies = await fetchMovies({ genre, limit: 1, count: 10, page: 5 });
                        const imageUrl = movies[0]?.posterUrl || "/default-poster.jpg";
                        return { name: genre, imageUrl };
                    } catch (error) {
                        console.error(`Ошибка загрузки для жанра ${genre}:`, error);
                        return { name: genre, imageUrl: "/default-poster.jpg" };
                    }
                })
            );
            setGenresWithImages(results);
            setLoading(false);
        };

        if (genres.length > 0) {
            fetchImages();
        }
    }, [genres]);

    return { genresWithImages, loading };
};