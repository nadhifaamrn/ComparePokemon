export const SET_SELECTED_POKEMON = "SET_SELECTED_POKEMON"
export const RESET_SELECTED_POKEMON = "RESET_SELECTED_POKEMON"
export const SET_SECOND_POKEMON = "SET_SECOND_POKEMON";
export const CLEAR_SECOND_POKEMON = "CLEAR_SECOND_POKEMON";
export type PokemonStats = Record<string, number>;

// setiap pokemon harus punya nama dan stats
export interface Pokemon {
  name: string;
  stats: PokemonStats;
}

// pilih pokemon pertama
export interface SetSelectedPokemonAction {
  type: typeof SET_SELECTED_POKEMON;
  payload: Pokemon;
}

// pilih pokemon kedua
export interface SetSecondPokemonAction {
  type: typeof SET_SECOND_POKEMON;
  payload: Pokemon;
}

// reset pokemon pertama
export interface ResetSelectedPokemonAction {
  type: typeof RESET_SELECTED_POKEMON;
}

// reset pokemon kedua
export interface ClearSecondPokemonAction {
  type: typeof CLEAR_SECOND_POKEMON;
}

export type PokemonActionTypes =
  | SetSelectedPokemonAction
  | ResetSelectedPokemonAction
  | ClearSecondPokemonAction
  | SetSecondPokemonAction;
