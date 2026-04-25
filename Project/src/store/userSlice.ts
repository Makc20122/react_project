import { createAsyncThunk, createSlice, type ActionReducerMapBuilder } from "@reduxjs/toolkit";
import type { IAuthInfo, IUser } from "../API/schemas";
import { fetchProfileInfo, login, logout } from "../API/auth";

interface UserState {
    user: IUser | null
}

const initialState: UserState = {
    user: null,
}

export const checkAuth = createAsyncThunk('user/checkAuth', async () => {
    const user = await fetchProfileInfo()
    return user
})

export const loginUser = createAsyncThunk('user/login', async (data: IAuthInfo) => {
    await login(data)
    const user = await fetchProfileInfo()
    return user
});


export const logoutUser = createAsyncThunk('user/logout', async () => {
    await logout()
    return null
})

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder: ActionReducerMapBuilder<UserState>) => {
        builder
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload;
            })
            .addCase(checkAuth.rejected, (state) => {
                state.user = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.user = action.payload;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
            });
    }
})

export default userSlice.reducer;