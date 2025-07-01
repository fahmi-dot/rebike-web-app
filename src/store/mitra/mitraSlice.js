import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    bikes: [],
    transactions: [],
    profile: null,
    financialSummary: null,
    revenueTrend: null,
    loading: false,
    summaryLoading: false,
    trendLoading: false,
    profileLoading: false,
    mutationLoading: false,
    error: null,
    payouts: [],
    payoutsLoading: false
};

const mitraSlice = createSlice({
    name: 'mitra',
    initialState,
    reducers: {
        fetchBikesRequest: (state) => { state.loading = true; },
        fetchBikesSuccess: (state, action) => { state.loading = false; state.bikes = action.payload; },
        fetchBikesFailure: (state, action) => { state.loading = false; state.error = action.payload; },
        fetchTransactionsRequest: (state) => { state.loading = true; },
        fetchTransactionsSuccess: (state, action) => { state.loading = false; state.transactions = action.payload; },
        fetchTransactionsFailure: (state, action) => { state.loading = false; state.error = action.payload; },
        addBikeRequest: (state) => { state.mutationLoading = true; state.error = null; },
        addBikeSuccess: (state) => { state.mutationLoading = false; },
        addBikeFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        confirmTransactionRequest: (state) => { state.mutationLoading = true; state.error = null; },
        confirmTransactionSuccess: (state) => { state.mutationLoading = false; },
        confirmTransactionFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        updateBikeRequest: (state) => { state.mutationLoading = true; state.error = null; },
        updateBikeSuccess: (state) => { state.mutationLoading = false; },
        updateBikeFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        deleteBikeRequest: (state) => { state.mutationLoading = true; state.error = null; },
        deleteBikeSuccess: (state, action) => {
            state.mutationLoading = false;
            state.bikes = state.bikes.filter(bike => bike.bikeID !== action.payload.bikeId);
        },
        deleteBikeFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        fetchFinancialSummaryRequest: (state) => { state.summaryLoading = true; },
        fetchFinancialSummarySuccess: (state, action) => { state.summaryLoading = false; state.financialSummary = action.payload; },
        fetchFinancialSummaryFailure: (state, action) => { state.summaryLoading = false; state.error = action.payload; },
        updateBikeStatusRequest: (state) => { state.mutationLoading = true; },
        updateBikeStatusSuccess: (state, action) => {
            state.mutationLoading = false;
            const index = state.bikes.findIndex(bike => bike.bikeID === action.payload.bikeID);
            if (index !== -1) {
                state.bikes[index] = { ...state.bikes[index], ...action.payload };
            }
        },
        updateBikeStatusFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },

        fetchProfileRequest: (state) => {
            state.profileLoading = true;
        },
        fetchProfileSuccess: (state, action) => {
            state.profileLoading = false;
            state.profile = action.payload;
        },
        fetchProfileFailure: (state, action) => {
            state.profileLoading = false;
            state.error = action.payload;
        },
        updateProfileRequest: (state) => {
            state.mutationLoading = true;
        },
        updateProfileSuccess: (state, action) => {
            state.mutationLoading = false;
            state.profile = action.payload;
        },
        updateProfileFailure: (state, action) => {
            state.mutationLoading = false;
            state.error = action.payload;
        },
        fetchPayoutsRequest: (state) => { state.payoutsLoading = true; },
        fetchPayoutsSuccess: (state, action) => {
            state.payoutsLoading = false;
            state.payouts = action.payload;
        },
        fetchPayoutsFailure: (state, action) => { state.payoutsLoading = false; state.error = action.payload; },

        requestPayoutRequest: (state) => { state.mutationLoading = true; },
        requestPayoutSuccess: (state) => { state.mutationLoading = false; },
        requestPayoutFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        fetchRevenueTrendRequest: (state) => {
            state.trendLoading = true;
        },
        fetchRevenueTrendSuccess: (state, action) => {
            state.trendLoading = false;
            state.revenueTrend = action.payload;
        },
        fetchRevenueTrendFailure: (state, action) => {
            state.trendLoading = false;
            state.error = action.payload;
        },
    },
});

export const {
    fetchBikesRequest, fetchBikesSuccess, fetchBikesFailure,
    fetchTransactionsRequest, fetchTransactionsSuccess, fetchTransactionsFailure,
    addBikeRequest, addBikeSuccess, addBikeFailure,
    confirmTransactionRequest, confirmTransactionSuccess, confirmTransactionFailure,
    updateBikeRequest, updateBikeSuccess, updateBikeFailure,
    deleteBikeRequest, deleteBikeSuccess, deleteBikeFailure,
    fetchFinancialSummaryRequest, fetchFinancialSummarySuccess, fetchFinancialSummaryFailure,
    updateBikeStatusRequest, updateBikeStatusSuccess, updateBikeStatusFailure,
    fetchProfileRequest, fetchProfileSuccess, fetchProfileFailure,
    updateProfileRequest, updateProfileSuccess, updateProfileFailure,
    fetchPayoutsRequest, fetchPayoutsSuccess, fetchPayoutsFailure,
    requestPayoutRequest, requestPayoutSuccess, requestPayoutFailure,
    fetchRevenueTrendRequest, fetchRevenueTrendSuccess, fetchRevenueTrendFailure,
} = mitraSlice.actions;

export default mitraSlice.reducer;