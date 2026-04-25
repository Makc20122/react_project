import { Suspense, useEffect, useState } from "react";
import { Hero } from "../components/Hero/Hero";
import { Loader } from "../components/Loader/Loader";
import { useParams } from "react-router-dom";
import FilmDescription from "../components/AboutFilm/FilmDescription";
import { fetchMovieById } from "../API/movies";
import type { IMovie } from "../API/schemas";

export const FilmPage = () => {
    const { id } = useParams()
    const [movie, setMovie] = useState<IMovie | null>(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMovieById(Number(id)).then((data) => {
            setMovie(data);
            setLoading(false);
        });
    }, [id]);


    if (loading) {
        return <Loader />;
    }

    if (!movie) {
        return <div>Фильм не найден</div>;
    }

    return (
        <>
            <Suspense fallback={<Loader />}>
                <Hero movie={movie} />
                <FilmDescription movie={movie} />
            </Suspense>
        </>
    )
};
