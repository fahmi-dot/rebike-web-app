import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    partners: [],
    selectedPartner: null,
    pickupPoints: [],
    loading: false,
    detailLoading: false,
    pointsLoading: false,
    mutationLoading: false,
    error: null,
    allPayouts: [],
    payoutsLoading: false,
};

const adminSlice = createSlice({
    name: 'admin',
    initialState,
    reducers: {
        // ... (reducers partner yang sudah ada) ...
        fetchPartnersRequest: (state) => { state.loading = true; },
        fetchPartnersSuccess: (state, action) => { state.loading = false; state.partners = action.payload; },
        fetchPartnersFailure: (state, action) => { state.loading = false; state.error = action.payload; },
        verifyPartnerRequest: (state) => { state.mutationLoading = true; state.error = null; },
        verifyPartnerSuccess: (state) => { state.mutationLoading = false; },
        verifyPartnerFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        fetchPartnerDetailRequest: (state) => { state.detailLoading = true; state.selectedPartner = null; },
        fetchPartnerDetailSuccess: (state, action) => { state.detailLoading = false; state.selectedPartner = action.payload; },
        fetchPartnerDetailFailure: (state, action) => { state.detailLoading = false; state.error = action.payload; },
        clearPartnerDetail: (state) => { state.selectedPartner = null; },

        fetchPickupPointsRequest: (state) => { state.pointsLoading = true; },
        fetchPickupPointsSuccess: (state, action) => {
            state.pointsLoading = false;
            state.pickupPoints = action.payload;
        },
        fetchPickupPointsFailure: (state, action) => { state.pointsLoading = false; state.error = action.payload; },

        createPickupPointRequest: (state) => { state.mutationLoading = true; },
        createPickupPointSuccess: (state) => { state.mutationLoading = false; },
        createPickupPointFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },

        updatePickupPointRequest: (state) => { state.mutationLoading = true; },
        updatePickupPointSuccess: (state) => { state.mutationLoading = false; },
        updatePickupPointFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },

        deletePickupPointRequest: (state) => { state.mutationLoading = true; },
        deletePickupPointSuccess: (state) => { state.mutationLoading = false; },
        deletePickupPointFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
        fetchAllPayoutsRequest: (state) => { state.payoutsLoading = true; },
        fetchAllPayoutsSuccess: (state, action) => {
            state.payoutsLoading = false;
            state.allPayouts = action.payload;
        },
        fetchAllPayoutsFailure: (state, action) => { state.payoutsLoading = false; state.error = action.payload; },

        processPayoutRequest: (state) => { state.mutationLoading = true; },
        processPayoutSuccess: (state) => { state.mutationLoading = false; },
        processPayoutFailure: (state, action) => { state.mutationLoading = false; state.error = action.payload; },
    },
});

export const {
    fetchPartnersRequest, fetchPartnersSuccess, fetchPartnersFailure,
    verifyPartnerRequest, verifyPartnerSuccess, verifyPartnerFailure,
    fetchPartnerDetailRequest, fetchPartnerDetailSuccess, fetchPartnerDetailFailure,
    clearPartnerDetail,
    fetchPickupPointsRequest, fetchPickupPointsSuccess, fetchPickupPointsFailure,
    createPickupPointRequest, createPickupPointSuccess, createPickupPointFailure,
    updatePickupPointRequest, updatePickupPointSuccess, updatePickupPointFailure,
    deletePickupPointRequest, deletePickupPointSuccess, deletePickupPointFailure,
    fetchAllPayoutsRequest, fetchAllPayoutsSuccess, fetchAllPayoutsFailure,
    processPayoutRequest, processPayoutSuccess, processPayoutFailure,
} = adminSlice.actions;

export default adminSlice.reducer;