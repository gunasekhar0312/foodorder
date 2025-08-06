import React, { useState } from "react";
const Search = (data) => {
  const [topRated,setTopRated] = useState([]);
  return (
    <div className=" m-2 p-4 flex justify-between left-10">
      <label className="input rounded-3xl ">
        <svg
          className="h-[1em] opacity-50 text-xl"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input
          type="search"
          className="grow text-white font-bold text-xl"
          placeholder="Search"
        />

        {/* <kbd className="kbd kbd-sm">⌘</kbd>
        <kbd className="kbd kbd-sm">K</kbd> */}
      </label>
      <button className="btn btn-outline text-xl btn-secondary">Top Rated</button>
    </div>
  );
};

export default Search;
