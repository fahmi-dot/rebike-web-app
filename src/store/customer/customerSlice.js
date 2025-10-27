import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    transactions: [],
    bookingResult: null,
    loading: false,
    mutationLoading: false,
    error: null,
};

const customerSlice = createSlice({
    name: 'customer',
    initialState,
    reducers: {
        fetchCustomerTransactionsRequest: (state) => {
            state.loading = true;
        },
        fetchCustomerTransactionsSuccess: (state, action) => {
            state.loading = false;
            state.transactions = action.payload;
        },
        fetchCustomerTransactionsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        createBookingRequest: (state) => {
            state.mutationLoading = true;
            state.bookingResult = null;
            state.error = null;
        },
        createBookingSuccess: (state, action) => {
            state.mutationLoading = false;
            state.bookingResult = action.payload;
        },
        createBookingFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        clearBookingResult: (state) => {
            state.bookingResult = null;
        }
    }
});

export const {
    fetchCustomerTransactionsRequest, fetchCustomerTransactionsSuccess, fetchCustomerTransactionsFailure,
    createBookingRequest, createBookingSuccess, createBookingFailure,
    clearBookingResult
} = customerSlice.actions;

export default customerSlice.reducer;