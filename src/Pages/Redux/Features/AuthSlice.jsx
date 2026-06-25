import { createSlice } from "@reduxjs/toolkit";
const authToken = localStorage.getItem("cflToken")

const authSlice = createSlice({
    name: "authSlice",
    initialState: {
        isAuthenticated: authToken ? true : false
    },
    reducers: {
        login: (state) => {
            state.isAuthenticated = true
        },
        logout: (state) => {
            state.isAuthenticated = false
        }
    }
})

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;


