// ambil semua nama pokemon -> autocomplete dan dropdown

import useSWR from "swr";
import { fetcher } from "../utils/fetcher";

const STORAGE_KEY = "pokemon_list"; // local storage (persistent)

export function usePokemonList() {
  // ada cache -> pakai, gak ada cache -> fetch
  const cached =
    typeof window !== "undefined"
      ? localStorage.getItem(STORAGE_KEY)
      : null;

  // key = null -> swr tidak fetch
  // key = string -> feych
  const { data, error } = useSWR(
    cached ? null : "https://pokeapi.co/api/v2/pokemon?limit=1302",
    fetcher,
    {
      revalidateOnFocus: false,
      onSuccess: (data) => {
        const names = data.results.map((p: any) => p.name);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(names));
      },
    },
  );

  // tentuin allPokemon
  // ada data pokemon di lokal/cached -> pake
  // gak ada data -> ambil dari API (data)
  // gak ada data, API belum ada -> empty array []
  const allPokemon = cached
    ? JSON.parse(cached)
    : data?.results.map((p: any) => p.name) ?? [];

  return {
    allPokemon,
    loading: !cached && !data && !error, // hanya true kalo belum ada cached, data, dan gak error
    error,
  };
}
