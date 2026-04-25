import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { IMovie } from "../API/schemas";
import { fetchMovieById, fetchRandomMovie } from "../API/movies";

interface MoviesState {
    currentHeroMovie: IMovie | null;
    loadingHero: boolean;
    updatingHero: boolean;
}

const initialState: MoviesState = {
    currentHeroMovie: null,
    loadingHero: true,
    updatingHero: false,
}

export const loadRandomMovie = createAsyncThunk(
    'movies/loadRandomMovie',
    async (isInitial: boolean = true) => {
        const movie = await fetchRandomMovie()
        return { movie, isInitial }
    }
)

export const loadMovieById = createAsyncThunk(
    'movies/loadMovieById',
    async (id: number) => {
        const movie = await fetchMovieById(id)
        return movie
    }
)


const moviesSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        clearHeroMovie: (state) => {
            state.currentHeroMovie = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadRandomMovie.pending, (state, action) => {
                if (action.meta.arg) {
                    state.loadingHero = true
                } else {
                    state.updatingHero = true
                }
            })
            .addCase(loadRandomMovie.fulfilled, (state, action) => {
                state.currentHeroMovie = action.payload.movie;
                state.loadingHero = false;
                state.updatingHero = false;
            })
            .addCase(loadRandomMovie.rejected, (state) => {
                state.loadingHero = false;
                state.updatingHero = false;
            })
            .addCase(loadMovieById.pending, (state) => {
                state.loadingHero = true;
            })
            .addCase(loadMovieById.fulfilled, (state, action) => {
                state.currentHeroMovie = action.payload;
                state.loadingHero = false;
                state.updatingHero = false;
            })
            .addCase(loadMovieById.rejected, (state) => {
                state.loadingHero = false;
                state.updatingHero = false;
            })

    }
})

export const { clearHeroMovie } = moviesSlice.actions;
export default moviesSlice.reducer;
