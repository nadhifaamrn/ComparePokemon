import React from "react";

export const HistoryList = React.memo(({ history }: any) => {
  return (
    <div className="mt-12 w-full max-w-3xl bg-white rounded-2xl p-6">
      <h3 className="text-2xl font-bold mb-4">Previous Comparisons</h3>

      <ul className="space-y-2">
        {[...history].reverse().map((item, idx) => (
          <li key={idx} className="flex justify-between border-b pb-2">
            <span className="capitalize">
              {item.first} vs {item.second}
            </span>
            <span className="font-semibold">
              {item.winner === "draw" ? "Draw" : `${item.winner} wins`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
});
