import { axiosInstance } from "./axiosInstance"
import type { IMovie } from "./schemas"

export const fetchFavorites = async (): Promise<IMovie[]> => {
    const response = await axiosInstance.get('/favorites')
    return response.data
}

export const addToFavorites = async (id: number) => {
    const response = await axiosInstance.post('/favorites', {
        id: String(id),
    })
    return response.data
}

export const deleteFromFavorites = async (id: number) => {
    const response = await axiosInstance.delete(`/favorites/${id}`)
    return response.data
}