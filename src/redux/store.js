import { createStore, combineReducers } from "redux"
import songsReducer from "./libraryReducers"

const rootReducer = combineReducers({
    cancion: songsReducer,
})

const store =createStore(rootReducer)

export default store;