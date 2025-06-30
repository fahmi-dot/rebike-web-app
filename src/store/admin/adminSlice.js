import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    partners: [],
    selectedPartner: null,
    pickupPoints: [], // State baru
    loading: false,
    detailLoading: false,
    pointsLoading: false, // State loading baru
    mutationLoading: false,
    error: null,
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

        // --- REDUCER BARU UNTUK PICKUP POINTS ---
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
    },
});

export const {
    fetchPartnersRequest, fetchPartnersSuccess, fetchPartnersFailure,
    verifyPartnerRequest, verifyPartnerSuccess, verifyPartnerFailure,
    fetchPartnerDetailRequest, fetchPartnerDetailSuccess, fetchPartnerDetailFailure,
    clearPartnerDetail,
    // Ekspor action baru
    fetchPickupPointsRequest, fetchPickupPointsSuccess, fetchPickupPointsFailure,
    createPickupPointRequest, createPickupPointSuccess, createPickupPointFailure,
    updatePickupPointRequest, updatePickupPointSuccess, updatePickupPointFailure,
    deletePickupPointRequest, deletePickupPointSuccess, deletePickupPointFailure,
} = adminSlice.actions;

export default adminSlice.reducer;