import { call, put, takeLatest } from 'redux-saga/effects';
import api from '../../api';
import {
    fetchPublicBikesRequest, fetchPublicBikesSuccess, fetchPublicBikesFailure,
    fetchBikeDetailRequest, fetchBikeDetailSuccess, fetchBikeDetailFailure,
    fetchPickupPointsRequest, fetchPickupPointsSuccess, fetchPickupPointsFailure
} from './publicSlice';

function* handleFetchPublicBikes() {
    try {
        const response = yield call(api.get, '/public/bikes');
        yield put(fetchPublicBikesSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPublicBikesFailure(error.response?.data?.message || 'Gagal memuat data motor.'));
    }
}

function* handleFetchBikeDetail(action) {
    try {
        const { bikeId } = action.payload;
        const response = yield call(api.get, `/public/bike/${bikeId}`);
        yield put(fetchBikeDetailSuccess(response.data.data));
    } catch (error) {
        yield put(fetchBikeDetailFailure(error.response?.data?.message || 'Gagal memuat detail motor.'));
    }
}

function* handleFetchPickupPoints() {
    try {
        const response = yield call(api.get, '/public/pickup-points');
        yield put(fetchPickupPointsSuccess(response.data.data));
    } catch (error) {
        yield put(fetchPickupPointsFailure(error.response?.data?.message || 'Gagal memuat titik jemput.'));
    }
}

function* publicSaga() {
    yield takeLatest(fetchPublicBikesRequest.type, handleFetchPublicBikes);
    yield takeLatest(fetchBikeDetailRequest.type, handleFetchBikeDetail);
    yield takeLatest(fetchPickupPointsRequest.type, handleFetchPickupPoints);
}

export default publicSaga;