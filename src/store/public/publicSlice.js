import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    bikes: [],
    bikeDetail: null,
    pickupPoints: [],
    loading: false,
    detailLoading: false,
    error: null,
};

const publicSlice = createSlice({
    name: 'public',
    initialState,
    reducers: {
        fetchPublicBikesRequest: (state) => { state.loading = true; },
        fetchPublicBikesSuccess: (state, action) => { state.loading = false; state.bikes = action.payload.data; },
        fetchPublicBikesFailure: (state, action) => { state.loading = false; state.error = action.payload; },

        fetchBikeDetailRequest: (state) => { state.detailLoading = true; state.bikeDetail = null; },
        fetchBikeDetailSuccess: (state, action) => { state.detailLoading = false; state.bikeDetail = action.payload; },
        fetchBikeDetailFailure: (state, action) => { state.detailLoading = false; state.error = action.payload; },

        fetchPickupPointsRequest: (state) => { state.loading = true; },
        fetchPickupPointsSuccess: (state, action) => { state.loading = false; state.pickupPoints = action.payload; },
        fetchPickupPointsFailure: (state, action) => { state.loading = false; state.error = action.payload; },
    }
});

export const {
    fetchPublicBikesRequest, fetchPublicBikesSuccess, fetchPublicBikesFailure,
    fetchBikeDetailRequest, fetchBikeDetailSuccess, fetchBikeDetailFailure,
    fetchPickupPointsRequest, fetchPickupPointsSuccess, fetchPickupPointsFailure
} = publicSlice.actions;

export default publicSlice.reducer;