import {
    SET_SELECTED_POKEMON, // pilih pokemon pertama
    RESET_SELECTED_POKEMON, // reset pokemon pertama
    SET_SECOND_POKEMON, // pilih pokemon kedua
    CLEAR_SECOND_POKEMON // reset pokemo kedua
} from "./pokemon.types";
import type { Pokemon } from "./pokemon.types";

// pilih pokemon pertama
export const setSelectedPokemon = (pokemon: Pokemon) => ({
  type: SET_SELECTED_POKEMON,
  payload: pokemon,
});

// pilih pokemon kedua
export const setSecondPokemon = (pokemon: Pokemon) => ({
  type: SET_SECOND_POKEMON,
  payload: pokemon,
});

// hapus pokemon kedua
export const clearSecondPokemon = () => ({
  type: CLEAR_SECOND_POKEMON,
});

// hapus pokemon pertama
export const resetSelectedPokemon = () => ({
  type: RESET_SELECTED_POKEMON,
});

