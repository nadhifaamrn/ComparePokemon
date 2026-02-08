import { // ambil action yang dibutuhin dan tipe data
  SET_FIRST_POKEMON,
  RESET_COMPARISON,
  SET_SECOND_POKEMON,
  ADD_HISTORY,
  SET_WINNER,
  RESET_HISTORY,
} from "./comparison.types";

import type { ComparisonActionTypes } from "./comparison.types";

// kondisi awal saat app dibuka
const initialState = {
  firstPokemon: null,
  secondPokemon: null,
  winner: null,
  history: [],
};

// fungsi fungsi yang dipanggil tiap ada dispatch
// baca action type, ambil action payload, hasilnya state baru
export default function comparisonReducer(
  state = initialState,
  action: ComparisonActionTypes,
) {
  switch (action.type) {
    case SET_FIRST_POKEMON: // set pokemon pertama
      return {
        ...state,
        firstPokemon: action.payload,
      };

    case SET_SECOND_POKEMON: //set pokemon kedua, otomatisada winner karena udh battle
      return {
        ...state,
        secondPokemon: action.payload,
        winner: null,
      };

    case ADD_HISTORY: // tambahin history, history lama disimpen jgn diapus
      return {
        ...state,
        history: [...state.history, action.payload],
      };

    case RESET_HISTORY: // reset history, kosongin array
      return {
        ...state,
        history: [],
      };

    case SET_WINNER: // pilih winner, payload isi nama pokemon atau draw
      return {
        ...state,
        winner: action.payload,
      };

    case RESET_COMPARISON: //berisihin arena
      return {
        firstPokemon: null,
        secondPokemon: null,
        winner: null,
        history: state.history, 
      };
    default:
      return state;
  }
}
