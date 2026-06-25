import authReducer from './Features/AuthSlice'; // Correct the import path as needed
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
    reducer: {
        auth: authReducer // Use the imported authReducer here
    }
});

export default store;
