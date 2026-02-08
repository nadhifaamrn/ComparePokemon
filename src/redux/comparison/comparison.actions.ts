// untukfungsi yg di UI untuk kirim perintah ke redux

import { 
  SET_FIRST_POKEMON, 
  RESET_COMPARISON, 
  SET_SECOND_POKEMON, 
  ADD_HISTORY, 
  SET_WINNER,
  RESET_HISTORY,
  type PokemonStats } from "../comparison/comparison.types"

  // pilih pokemon pertama
export const setFirstPokemon = (pokemon: {
  name: string
  stats: PokemonStats
}) => ({
  type: SET_FIRST_POKEMON, 
  payload: pokemon
})

// reset battle
export const resetComparison = () => ({
  type: RESET_COMPARISON
})

// pilih second pokemon
export const setSecondPokemon = (pokemon: {
  name: string
  stats: PokemonStats
}) => ({
  type: SET_SECOND_POKEMON,
  payload: pokemon
})

// simpen history => data yang dikirim harus ada pokemon 1, pokemon 2 dan history
export const addHistory = (history: {
  first: string
  second: string
  winner: string
}) => ({
  type: ADD_HISTORY,
  payload: history
})

// tentukan pemenang, winner harus antara 1 pokemon atau draw
export const setWinner = (winner: string | "draw") => ({
  type: SET_WINNER,
  payload: winner,
});

// clear history
export const resetHistory = () => ({
  type: RESET_HISTORY,
});
