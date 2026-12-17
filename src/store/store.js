import {configureStore} from '@reduxjs/toolkit'
import gameReducer from './gameSlice'
import {phrasesApi} from './phrasesApi'

const store = configureStore({
    reducer: {
        game: gameReducer,
        [phrasesApi.reducerPath]: phrasesApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(phrasesApi.middleware),
});

export default store;