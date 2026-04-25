import { axiosInstance } from "./axiosInstance";
import type { IMovie } from "./schemas";

interface MovieFilters {
    count?: number
    page?: number
    genre?: string
    title?: string
    limit?: number;
}

export const fetchMovies = async (filters: MovieFilters = {}): Promise<IMovie[]> => {
    const response = await axiosInstance.get('/movie', {
        params: filters
    })
    return response.data
}

export const fetchTop10Movies = async (): Promise<IMovie[]> => {
    const response = await axiosInstance.get('/movie/top10')
    return response.data
}

export const fetchGenres = async (): Promise<string[]> => {
    const response = await axiosInstance.get('/movie/genres')
    return response.data
}

export const fetchMovieById = async (id: number): Promise<IMovie> => {
    const response = await axiosInstance.get(`/movie/${id}`)
    return response.data
}

export const fetchRandomMovie = async (): Promise<IMovie> => {
    const response = await axiosInstance.get('/movie/random')
    return response.data
}