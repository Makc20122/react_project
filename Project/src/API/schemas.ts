import * as z from "zod"

const UserSchema = z.object({
    name: z.string(),
    surname: z.string(),
    email: z.email({ message: "Please enter a valid email" }),
    favorites: z.array(z.string()),
})

export type IUser = z.infer<typeof UserSchema>

const AuthInfo = z.object({
    email: z.email({ message: "Please enter a valid email" }),
    password: z.string()
})

export type IAuthInfo = z.infer<typeof AuthInfo>

const SuccessfulResult = z.object({
    result: z.boolean(),
})

export type ISuccessfulResult = z.infer<typeof SuccessfulResult>

const Error = z.object({
    error: z.string()
})

export type IError = z.infer<typeof Error>

const RegisterData = z.object({
    email: z.email(),
    password: z.string(),
    name: z.string(),
    surname: z.string()
})

export type IRegisterData = z.infer<typeof RegisterData>

export const Movie = z.object({
    id: z.number(),
    title: z.string(),
    originalTitle: z.string(),
    language: z.string(),
    releaseYear: z.number(),
    releaseDate: z.string(),
    genres: z.array(z.string()),
    plot: z.string(),
    runtime: z.number(),
    budget: z.string(),
    revenue: z.string(),
    homepage: z.url(),
    status: z.string(),
    posterUrl: z.url(),
    backdropUrl: z.url(),
    trailerUrl: z.url(),
    trailerYoutubeId: z.string(),
    tmdbRating: z.number(),
    search: z.string(),
    keywords: z.array(z.string()),
    countriesOfOrigin: z.array(z.string()),
    languages: z.array(z.string()),
    cast: z.array(z.string()),
    director: z.string(),
    production: z.string(),
    awardsSummary: z.string(),
})

export type IMovie = z.infer<typeof Movie>

const ApiResponse = z.object({
    code: z.number(),
    type: z.string(),
    message: z.string()
})

export type IApiResponse = z.infer<typeof ApiResponse>

const favorites_body = z.object({
    id: z.string()
})

export type Ifavorites_body = z.infer<typeof favorites_body>
