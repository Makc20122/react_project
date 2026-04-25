import { useEffect, useState } from "react";
import { Loader } from "../Loader/Loader";
import styles from "./Hero.module.scss";
import StarLogo from "./../../assets/svg/star.svg?react";
import HeartLogo from "./../../assets/svg/heart.svg?react";
import HeartFilledLogo from "./../../assets/svg/heart-filled.svg?react";
import ReloadLogo from "./../../assets/svg/reload.svg?react";
import { formatRuntime } from "../../utils/formatTime";
import { getRatingClass } from "../../utils/getRatingClass";
import { Link } from "react-router-dom";
import { Container } from "../Container/Container";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { loadRandomMovie } from "../../store/moviesSlice";
import type { IMovie } from "../../API/schemas";
import { addToFavorites, deleteFromFavorites, fetchFavorites } from "../../API/favorites";
import VideoModal from "../VideoModal/VideoModal";
import { openAuth } from "../../store/modalSlice";
import getYoutubeId from "../../utils/getYoutubeId";

interface HeroProps {
  movie?: IMovie | null;
  isOnMainPage?: boolean
}

export const Hero = ({ movie: externalMovie, isOnMainPage = false }: HeroProps) => {
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showVideo, setShowVideo] = useState(false);
  const { user } = useSelector((state: RootState) => state.user)

  const dispatch = useDispatch<AppDispatch>()

  const { currentHeroMovie: reduxMovie, loadingHero } = useSelector(
    (state: RootState) => state.movies
  )

  const movie = isOnMainPage ? reduxMovie : externalMovie;
  const isLoading = isOnMainPage ? loadingHero : false;

  useEffect(() => {
    if (isOnMainPage && !reduxMovie) {
      dispatch(loadRandomMovie(true));
    }
  }, [isOnMainPage, dispatch, reduxMovie]);


  useEffect(() => {
    if (!user) return
    const checkIfFavorite = async () => {
      if (!movie?.id) return;

      try {
        const favorites = await fetchFavorites();
        setIsFavorite(favorites.some(fav => fav.id === movie.id))
      } catch (error) {
        console.error('Ошибка проверки избранного', error);
      }
    };

    checkIfFavorite();
  }, [movie?.id]);

  const handleToggleFavorite = async () => {
    if (!movie?.id) return;

    setLoading(true);
    try {
      if (isFavorite) {
        await deleteFromFavorites(movie.id);
        setIsFavorite(false);
      } else {
        await addToFavorites(movie.id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Ошибка', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateMovie = () => {
    if (isOnMainPage) {
      dispatch(loadRandomMovie(false));
    }
  };

  if (isLoading && !movie) {
    return <Loader />;
  }

  if (!movie) {
    return null;
  }

  // Получаем превью из YouTube, если нет постера
  const youtubeId = getYoutubeId(movie.trailerUrl)
  const previewUrl = youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : undefined
  const imageUrl = movie.posterUrl || previewUrl

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.hero__about}>
          <div className={styles.hero__inner}>
            <div className={styles.hero__metrics}>
              <span
                className={`${styles.hero__rating} ${styles[`hero__rating--${getRatingClass(movie.tmdbRating)}`]}`}
              >
                <StarLogo className={styles.hero__star} />
                {movie.tmdbRating.toLocaleString("ru-RU")}
              </span>
              <span className={styles.hero__metric}>{movie.releaseYear}</span>
              <span className={styles.hero__metric}>{movie.genres[0]}</span>
              <span className={styles.hero__metric}>
                {formatRuntime(movie.runtime)}
              </span>
            </div>
            <h1 className={styles.hero__title}>{movie.title}</h1>
            <p className={styles.hero__text}>{movie.plot}</p>
            <div className={styles.hero__nav}>
              <button
                className={`${styles["hero__btn--accent"]} ${styles.hero__btn} ${!isOnMainPage && styles["hero__btn--xl"]}`}
                type="button"
                onClick={() => setShowVideo(true)}
              >
                Трейлер
              </button>
              {showVideo && (
                <VideoModal trailerUrl={movie.trailerUrl} onClose={() => setShowVideo(false)} />
              )}
              {isOnMainPage && (
                <Link
                  to={`/movie/${movie.id}`}
                  className={`${styles.hero__btn} ${styles['hero__btn--midi']}`}
                >
                  О фильме
                </Link>
              )}
              <button
                className={`${styles.hero__btn} 
                ${styles['hero__btn--mini']}`}
                type="button"
                onClick={user ? handleToggleFavorite : () => dispatch(openAuth())}
                disabled={loading}
              >
                {isFavorite ? <HeartFilledLogo className={styles.hero__svg} /> : <HeartLogo className={styles.hero__svg} />}
              </button>
              {isOnMainPage && (
                <button
                  className={`${styles.hero__btn} 
                ${styles['hero__btn--mini']}`}
                  type="button"
                  onClick={handleUpdateMovie}
                >
                  <ReloadLogo className={styles.hero__svg} />
                </button>)}
            </div>
          </div>
          <div className={styles.hero__poster}>
            <img
              className={styles.hero__img}
              src={imageUrl}
              alt="Постер к фильму"
            />
          </div>
        </div>
      </Container>
    </section >
  );
};
