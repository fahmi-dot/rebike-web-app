import { all } from 'redux-saga/effects';
import authSaga from './auth/authSaga';
import mitraSaga from './mitra/mitraSaga';
import adminSaga from './admin/adminSaga';
import publicSaga from './public/publicSaga';
import customerSaga from './customer/customerSaga';

export default function* rootSaga() {
    yield all([
        authSaga(),
        mitraSaga(),
        adminSaga(),
        publicSaga(),
        customerSaga(),
    ]);
}