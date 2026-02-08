// Gblobal header agar reusable

import { Link  } from "react-router-dom";

export const Header = () => {
  return (
    <div className="flex bg-red-700 px-6 py-2 items-center gap-2 drop-shadow">
      <Link to="/">
        <img src="/src/images/pokeball.png" alt="" className="w-20 h-20 cursor-pointer"/>
      </Link>
      <h1 className="text-2xl font-bold text-white cursor-default">Pokemon Comparison</h1>
    </div>
  );
};
