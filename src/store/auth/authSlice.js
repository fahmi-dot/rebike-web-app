import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    mutationLoading: false,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        loginSuccess: (state, action) => {
            state.loading = false;
            state.isAuthenticated = true;
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        loginFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        },
        changePasswordRequest: (state) => {
            state.mutationLoading = true;
            state.error = null;
        },
        changePasswordSuccess: (state) => {
            state.mutationLoading = false;
        },
        changePasswordFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
    },
});

export const {
    loginRequest, loginSuccess, loginFailure, logout,
    changePasswordRequest, changePasswordSuccess, changePasswordFailure
} = authSlice.actions;

export default authSlice.reducer;