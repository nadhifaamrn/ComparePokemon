// menggabungkan semua reducer kecil menjadi satu reducer bear
// redux store hanya bisa menerima satu reducer, makanya butuh combineReducers

import { combineReducers } from "redux";
import pokemonReducer from "../redux/pokemon/pokemon.reducer";
import comparisonReducer from "../redux/comparison/comparison.reducer";

const rootReducer = combineReducers({
    pokemon: pokemonReducer,
    comparison: comparisonReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;