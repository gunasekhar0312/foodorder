import {configureStore} from "@reduxjs/toolkit"
import addReducer from "./item";
const dataStore  = configureStore({
    reducer:{
        item:addReducer
    }
})

export default dataStore;