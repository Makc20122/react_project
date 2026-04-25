import { axiosInstance } from "./axiosInstance";
import type { IAuthInfo, IRegisterData, IUser } from "./schemas";

export const login = async (info: IAuthInfo) => {
    const response = await axiosInstance.post('/auth/login', {
        email: info.email,
        password: info.password,
    })
    return response.data
}

export const logout = async (): Promise<boolean> => {
    const response = await axiosInstance.get('/auth/logout')
    return response.data
}

export const register = async (info: IRegisterData) => {
    const response = await axiosInstance.post('/user', {
        email: info.email,
        password: info.password,
        name: info.name,
        surname: info.surname,
    })
    return response.data
}

export const fetchProfileInfo = async (): Promise<IUser> => {
    const response = await axiosInstance.get('/profile')
    return response.data
}