// fetch data pokemon dari PokeAPI
// pindah juga ke halaman compare

import { useParams } from "react-router-dom";
import { Header } from "../components/Header";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSelectedPokemon } from "../redux/pokemon/pokemon.actions"; // simpen pokemon yang diinput
import { extractStats } from "../utils/extractStats"; // rapihin stats dari API

export default function Stats() {
  const { name } = useParams(); // ambil nama dari url
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState<any>(null); // raw data pokemon dari API
  const [description, setDescription] = useState(""); // deskripsi pokemon
  const [loading, setLoading] = useState(true); // status fetch

  useEffect(() => {
    // debugging: cek berapa kali ini muncul di console
    console.log("Effect dijalankan untuk name:", name);
    if (!name) return;

    let isMounted = true; // flag untuk cegah setstate setelah component unmount
    setLoading(true); // reset loading setiap pokemon baru dibuka

    const fetchData = async () => {
      try {
        const [pokemonRes, speciesRes] = await Promise.all([
          fetch(`https://pokeapi.co/api/v2/pokemon/${name}`),
          fetch(`https://pokeapi.co/api/v2/pokemon-species/${name}`),
        ]);

        // parse json
        const pokemonData = await pokemonRes.json();
        const speciesData = await speciesRes.json();

        // kalo masih mounted, update state
        if (isMounted) {
          setPokemon(pokemonData);
          const entry = speciesData.flavor_text_entries.find(
            // ambil yang bahasa inggris
            (e: any) => e.language.name === "en",
          );
          setDescription(entry?.flavor_text.replace(/\f/g, " ") ?? ""); // rapihin format karakter
          setLoading(false); // gak loading
        }
      } catch (error) {
        console.error("Error fetching:", error);
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [name]); // ignore linter jangan tambahin pokemon/loading -> effect infinit loop

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="bg-[url(/src/images/wallpaper.jpg)] bg-cover bg-center min-h-screen py-20">
        {loading && <Spinner />}

        {/* !loading biar gak render kalo data belum siap */}
        {!loading && pokemon && (
          <div className="bg-white/90 rounded-3xl shadow-xl max-w-2xl w-full p-10 grid md:grid-cols-2 gap-10 m-auto">
            <div className="flex items-center justify-center">
              <img
                src={
                  pokemon.sprites?.other?.["official-artwork"]?.front_default ||
                  ""
                }
                alt={pokemon.name}
                className="w-64 h-64 object-contain drop-shadow-xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold mb-2 capitalize">
                {pokemon.name}
              </h2>
              <div className="flex gap-6 text-gray-500 italic mb-4">
                <span>ID: {pokemon.id}</span>
                <span>Type: {pokemon.types?.[0]?.type?.name}</span>
              </div>
              <hr className="mb-4" />
              <div className="grid grid-cols-2 gap-y-3 mb-4">
                <p>
                  <strong>Base Exp:</strong> {pokemon.base_experience}
                </p>
                <p>
                  <strong>Height:</strong> {(pokemon.height / 10).toFixed(1)} m
                </p>
                <p>
                  <strong>Weight:</strong> {(pokemon.weight / 10).toFixed(1)} kg
                </p>
              </div>
              <p className="text-gray-600 mb-6">{description}</p>

              <button
                className="bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition"
                onClick={() => {
                  if (!pokemon) return;
                  // simpan pokemon ke redux, pindah ke page compare, page compare ambil data dari redux
                  dispatch(
                    setSelectedPokemon({
                      name: pokemon.name,
                      stats: extractStats(pokemon.stats),
                    }),
                  );
                  navigate("/compare");
                }}
              >
                Compare
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
