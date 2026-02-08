// simpen data yang dibutuhin untuk comparison

// define nama unik untuk setiap aksi
export const SET_FIRST_POKEMON = "SET_FIRST_POKEMON" // pokemon pertama
export const RESET_COMPARISON = "RESET_COMPARISON" // reset comparison
export const SET_SECOND_POKEMON = "SET_SECOND_POKEMON" // pokemon kedua
export const ADD_HISTORY = "ADD_HISTORY" // tambahin history
export const SET_WINNER = "SET_WINNER";  // tambahin winner
export const RESET_HISTORY = "RESET_HISTORY"; // reset history

// data stats pada pokemon wajib ada hp, attack, etc.
export interface PokemonStats {
  hp: number
  attack: number
  defense: number
  specialAttack: number
  specialDefense: number
  speed: number
}

// tipe data pemenang
export type ComparisonWinner = string | "draw";

// klo mau kirim aksi set_winner harus ada payload comparisonwinner
export interface SetWinnerAction {
  type: typeof SET_WINNER;
  payload: ComparisonWinner;
}

// aturan untuk et_first_pokemon, wajib ada data (payload) yang isinya nama dan statsz
export interface SetFirstPokemonAction {
  type: typeof SET_FIRST_POKEMON
  payload: {
    name: string
    stats: PokemonStats
  }
}

// intinya ini sama sama untuk reset, tipenya ya reset_apa, gaperlu ada payload
export interface ResetComparisonAction {
  type: typeof RESET_COMPARISON
}
export interface ResetHistoryAction {
  type: typeof RESET_HISTORY
}

// aturan untuk et_second_pokemon, wajib ada data (payload) yang isinya nama dan statsz
export interface SetSecondPokemonAction {
  type: typeof SET_SECOND_POKEMON
  payload: {
    name: string
    stats: PokemonStats
  }
}

// untuk compare history harus ada pokemon a, pokemon b, dan siapa yang menang
export interface CompareHistory {
  first: string
  second: string
  winner: string
}

// untuk action add history harus ada si comparehistory juga
export interface AddHistoryAction {
  type: typeof ADD_HISTORY
  payload: CompareHistory
}

// tpe yang dikirim ke reducer
export type ComparisonActionTypes =
  | SetFirstPokemonAction
  | SetSecondPokemonAction
  | AddHistoryAction
  | ResetComparisonAction
  | SetWinnerAction
  | ResetHistoryAction
