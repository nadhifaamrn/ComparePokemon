// Landing page + searhc pokemon

import { Header } from "../components/Header";
import { useNavigate } from "react-router-dom"; // pindah halaman
import { usePokemonList } from "../hooks/usePokemonList"; // cust hook ambil daftar semua pokemon
import { useAutocomplete } from "../hooks/useAutocomplete"; // cust hook untuk autocomplete
import { useMemo } from "react"; // stabilize data

export default function Home() {
  const navigate = useNavigate();
  const { allPokemon } = usePokemonList(); // ambil list pokemon, awal render -> [], setelah fetch/cache ada isinya
  
  // allPokemon bisa berubah reference, useAutocomplete pakai useMemo
  const stableData = useMemo(() => 
    allPokemon || 
  [], [allPokemon]); //avoid unnecessary recalling effect even if the data is the same

  // query -> nilai input, setQuery -> update input, suggestions -> list dropdown, handleslect -> klik item
  const { query, setQuery, suggestions, handleSelect } = useAutocomplete({
    data: stableData,
  });

  const handleSubmit = () => {
    if (!query) return; // gaada isi ya gakan jalan

    navigate(`/stats/${query.toLowerCase()}`); // pindah ke stats.tsx
  };

  return (
    <div>
      <Header />
      <div className="bg-[url(/src/images/wallpaper.jpg)] bg-cover bg-center min-h-screen py-20">
        <div className="flex w-full flex-col items-center justify-center relative">
          <h2 className="text-white text-6xl font-bold drop-shadow mb-10">
            Find your Pokemon!
          </h2>

          <div className="flex items-center w-full max-w-xl relative"> 
            {/* input  */}
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()} // tiap ketik -> update state
              placeholder="Type here..."
              className="w-full text-2xl h-20 bg-white rounded-l-full px-10 focus:outline-none"
            />

            {/* button enter  */}
            <button
              onClick={handleSubmit}
              className="bg-red-600 h-20 text-white px-12 rounded-r-full hover:bg-red-700 text-2xl"
            >
              <strong>Enter</strong>
            </button>

            {/* dropdown autocomplete con. render -> baaru muncul kalo ada input  */}
            {suggestions.length > 0 && (
              <ul className="absolute top-full mt-2 w-full bg-white shadow-xl rounded-xl">
                {suggestions.map((name) => (
                  <li
                    key={name}
                    onClick={() => handleSelect(name)}
                    className="px-6 py-3 hover:bg-gray-100 cursor-pointer capitalize"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
