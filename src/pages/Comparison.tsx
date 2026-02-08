import React, { Suspense, useCallback, useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useDispatch } from "react-redux";
import { extractStats } from "../utils/extractStats";
import { compareStats } from "../utils/compareStats";
import { usePokemonList } from "../hooks/usePokemonList";
import { useAutocomplete } from "../hooks/useAutocomplete";
import { useSelector } from "react-redux";
import type { RootState } from "../app/rootReducer";
import {
  resetComparison,
  setWinner,
} from "../redux/comparison/comparison.actions";
import { addHistory } from "../redux/comparison/comparison.actions";
import {
  setSelectedPokemon,
  setSecondPokemon,
  clearSecondPokemon,
} from "../redux/pokemon/pokemon.actions";
import { HistoryList } from "../components/HistoryList";
import { resetHistory } from "../redux/comparison/comparison.actions";
import { useMemo } from "react";

// code splitting, table comparison baru load pas dibutuhkan
const ComparisonTable = React.lazy(
  () => import("../components/ComparisonTable"),
);

export default function Comparison() {
  const dispatch = useDispatch();
  const [visibleStats, setVisibleStats] = useState<any[]>([]); // animasi delay 1 detik per stat
  const { allPokemon } = usePokemonList(); // ambil list pokemon, awal render -> [], setelah fetch/cache ada isinya

  // allPokemon bisa berubah reference, useAutocomplete pakai useEffect
  const stableData = useMemo(() => allPokemon || [], [allPokemon]); // avoid unnecessary rerendering

  // untuk ambil pokemon yang sedang dibandingkan
  const { firstPokemon, secondPokemon } = useSelector(
    (state: RootState) => state.pokemon,
  );

  // untuk ambil hasil compare dan history
  const { winner, history } = useSelector(
    (state: RootState) => state.comparison,
  );

  // untuk ambil isi input, hasil filter, klik item dropdown
  const { query, setQuery, suggestions, handleSelect, setSuggestions } =
    useAutocomplete({
      data: stableData,
    });

  // untuk fetch + set pokemon yang bakal di-compare
  // pake callback biar fungsi gak dibuat ulang
  const handleCompare = useCallback(async () => {
    if (!query) return;

    // fetch + normalisasi data
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
    const data = await res.json();
    const formattedStats = extractStats(data.stats);

    //  input pertama -> jadi pokemon A / selected pokemon
    if (!firstPokemon) {
      dispatch(
        setSelectedPokemon({
          name: data.name,
          stats: formattedStats,
        }),
      );
      setQuery("");
      setSuggestions([]);
    } else { // input kedua -> jadi pokemon B / second pokemon / yang bakal di-compare
      dispatch(
        setSecondPokemon({
          name: data.name,
          stats: formattedStats,
        }),
      );
      setSuggestions([]);
    }
  }, [query, firstPokemon, dispatch]);

  // compare dan animasi
  useEffect(() => {
    if (!firstPokemon || !secondPokemon) return; // belum ada kedua pokemon -> jangan animate
    if (visibleStats.length > 0) return; // udah jalan animasinya -> stop biar ga duplicate
    setVisibleStats([]);

    // untuk ambil hasil siapa yang menang dari komparasi pokemon A dan B
    const { result, finalWinner } = compareStats(firstPokemon, secondPokemon);
    let cancelled = false;

    // stat muncul satu-satu, winner muncul di akhir
    async function reveal() {
      for (let i = 0; i < result.length; i++) {
        await new Promise((res) => setTimeout(res, 1000));
        if (cancelled) return; // in case user tiba tiba pindah pokeomn / componen unmount
        setVisibleStats((prev) => [...prev, result[i]]);
      }
      dispatch(setWinner(finalWinner));
    }
    reveal();

    // cleanup async, cegah state update setelah unmount
    return () => {
      cancelled = true;
    };
  }, [firstPokemon, secondPokemon]);

  // simpen historu
  useEffect(() => {
    if (!winner || !firstPokemon || !secondPokemon) return; // hanya dicatat kalo udah ada winner
    // redux sebagai log pertandingan -> ada di devtools
    dispatch(
      addHistory({
        first: firstPokemon.name,
        second: secondPokemon.name,
        winner,
      }),
    );
  }, [winner]);

  // ketika leave page, winner dan animasi dibersihkan (cleanup)
  useEffect(() => {
    return () => {
      dispatch(resetComparison());
    };
  }, []);

  // reset pas first pokemon berubah
  // user ganti pokemon -> compare ulang
  useEffect(() => {
    dispatch(resetComparison());
    setVisibleStats([]);
  }, [firstPokemon]);

  // reset second pokemon saat mount
  useEffect(() => {
    dispatch(resetComparison());
    dispatch(clearSecondPokemon());
    setVisibleStats([]);
  }, []);

  // untuk button reset
  const handleReset = () => {
    dispatch(resetComparison());
    setVisibleStats([]);
    setQuery("");
  };

  return (
    <div>
      <Header />

      <div className="bg-[url(/src/images/wallpaper.jpg)] bg-cover bg-center min-h-screen py-20">
        <div className="flex w-full flex-col items-center justify-center">
          <h2 className="text-white text-6xl font-bold drop-shadow mb-10">
            Choose Pokemon to Compare
          </h2>

          <div className="relative flex w-full justify-center items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type Pokemon name..."
              className="w-full text-2xl h-20 max-w-xl bg-white rounded-tl-full rounded-bl-full shadow-lg px-10 focus:outline-none"
            />

            {/* dropdown */}
            {suggestions.length > 0 && query && (
              <ul className="absolute top-20 w-full max-w-xl bg-white rounded-xl shadow-xl z-10">
                {suggestions.map((name) => (
                  <li
                    key={name}
                    onClick={() => handleSelect(name)}
                    className="px-6 py-3 cursor-pointer hover:bg-gray-100 capitalize"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}

            <button
              onClick={handleCompare}
              className="bg-red-600 h-20 text-white rounded-tr-full rounded-br-full px-12 shadow-lg hover:bg-red-700 text-2xl"
            >
              <strong>Compare</strong>
            </button>
          </div>
          {visibleStats.length > 0 && firstPokemon && secondPokemon && (
            <div className="bg-white rounded-2xl p-6 mt-10 w-full max-w-3xl">
              <Suspense
                fallback={
                  <div className="text-white">Loading comparison...</div>
                }
              >
                <ComparisonTable
                  result={visibleStats}
                  pokemonA={firstPokemon.name}
                  pokemonB={secondPokemon.name}
                />
              </Suspense>
              {winner && (
                <div className="mt-8 text-center text-3xl font-bold">
                  {winner === "draw" ? (
                    <span className="text-gray-600">Draw</span>
                  ) : (
                    <span className="text-green-600 capitalize">
                      {winner} wins!
                    </span>
                  )}
                </div>
              )}
              <button
                onClick={handleReset}
                className="bg-gray-800 text-white px-8 py-3 rounded-full hover:bg-gray-900 transition shadow-lg mt-4"
              >
                Compare Again ↻
              </button>
            </div>
          )}
          {visibleStats.length > 0 && firstPokemon && secondPokemon && (
            <>
              {history.length > 0 && <HistoryList history={history} />}

              <button
                onClick={() => dispatch(resetHistory())}
                className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition shadow mt-6"
              >
                Clear History
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
