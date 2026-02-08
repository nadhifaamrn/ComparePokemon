type ComparisonTableProps = {
  result: {
    stat: string;
    a: number;
    b: number;
    winner: string;
  }[];
  pokemonA: string;
  pokemonB: string;
};

const ComparisonTable = ({
  result,
  pokemonA,
  pokemonB,
}: ComparisonTableProps) => {
  return (
    <table className="w-full text-center border-collapse">
      <thead>
        <tr className="bg-red-600 text-white">
          <th className="p-2">Stat</th>
          <th className="p-2 capitalize">
            {pokemonA}
            <span className="mx-2 text-white/70">VS</span>
            {pokemonB}
          </th>
          <th className="p-2">Winner</th>
        </tr>
      </thead>

      <tbody>
        {result.map((row) => (
          <tr key={row.stat} className="border-b">
            <td className="capitalize p-2">{row.stat}</td>

            <td className="p-2">
              <span className="font-semibold">{row.a}</span>
              <span className="mx-2 text-gray-400">:</span>
              <span className="font-semibold">{row.b}</span>
            </td>

            <td
              className={`p-2 font-bold ${
                row.winner === pokemonA
                  ? "text-green-600"
                  : row.winner === pokemonB
                  ? "text-blue-600"
                  : "text-gray-500"
              }`}
            >
              {row.winner}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ComparisonTable;