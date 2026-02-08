import {
  SET_SELECTED_POKEMON,
  RESET_SELECTED_POKEMON,
  SET_SECOND_POKEMON,
  CLEAR_SECOND_POKEMON
} from "./pokemon.types";

import type { Pokemon, PokemonActionTypes } from "./pokemon.types";

//pokemon pertma dan kedua tipenya harus Pokemon -> ada nama dan stat
type PokemonState = {
  firstPokemon: Pokemon | null,
  secondPokemon: Pokemon | null,
};

// datanya -> biasanya kalo buka aplikasi kan masih koong
const initialState: PokemonState = {
  firstPokemon: null,
  secondPokemon: null,
};

export default function pokemonReducer(
  state = initialState,
  action: PokemonActionTypes,
): PokemonState {
  switch (action.type) {
    //pilih pokemon pertama
    case SET_SELECTED_POKEMON:
      return {
        ...state,
        firstPokemon: action.payload,
      };

      // pilih pokemon kedua
    case SET_SECOND_POKEMON:
      return {
        ...state,
        secondPokemon: action.payload,
      };

      // compare lagi, null in second pokemon
      case CLEAR_SECOND_POKEMON:
        return {
          ...state,
          secondPokemon: null,
        };

        //cleanup, reset both pokemons 
    case RESET_SELECTED_POKEMON:
      return {
        ...state,
        firstPokemon: null,
        secondPokemon: null,
      };

    default:
      return state;
  }
}
