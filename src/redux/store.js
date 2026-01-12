import {configureStore} from "@reduxjs/toolkit";
import searchReducer from './slice/SearchSlice'
import collectionReducer from './slice/CollectionSlice'


export const store = configureStore({
    reducer:{
        collection : collectionReducer,
        search : searchReducer,       
    },
})