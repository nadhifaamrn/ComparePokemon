// urus input autocomplete

import { useEffect, useState } from "react";

interface UseAutocompleteProps {
  data: string[]; // sumber autocomplete
  limit?: number; // limit
}

export const useAutocomplete = ({ data, limit = 6 }: UseAutocompleteProps) => {
  const [query, setQuery] = useState(""); // controlled input di hoem
  const [suggestions, setSuggestions] = useState<string[]>([]); // isis dropdwon autocomplete

  // jalan tiap kali user ngetik query, data pokemon dateng, atau limit berubah
  useEffect(() => {
    // 1. input kosong -> dropdown harus ilang
    if (!query) {
      setSuggestions((prev) => (prev.length === 0 ? prev : []));
      return;
    }

    // agar fitur tidak dipanggil tiap huruf
    const delayDebounceFn = setTimeout(() => {
      const lowerCaseQuery = query.toLowerCase(); //input sama aja mau besar atau kecil

      // ambil semua pokemon yang ada teks input -> %{input}
      const filtered = data.filter((item) =>
        item.toLowerCase().includes(lowerCaseQuery),
      );

      // 1 input === 1 hasil
      const isExactMatch =
        filtered.length === 1 && filtered[0].toLowerCase() === lowerCaseQuery;

      // kalo udah ngetik lengkap/klik suggestions ga perlu muncul dropdown lagi
      if (isExactMatch) {
        setSuggestions((prev) => (prev.length === 0 ? prev : []));
      } else {
        // tampilkan dropdown
        setSuggestions(filtered.slice(0, limit));
      }
    }, 300);

    // cleanup biar gak running terus si useeffect
    return () => clearTimeout(delayDebounceFn);
  }, [query, data, limit]);

  const handleSelect = (value: string) => {
    setQuery(value); // isi input = value
    setSuggestions([]); // tutup dropdown
  };

  // value hook yang akan dikirim
  return {
    query,
    setQuery,
    suggestions,
    handleSelect,
    setSuggestions,
  };
};
