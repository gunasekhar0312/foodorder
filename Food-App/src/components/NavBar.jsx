import React from "react";

const NavBar = () => {
  return (
    <div className="flex font-bold text-black rounded justify-between items-center h-fit p-4 m-1 bg-amber-100">
      <div className="left">
        
      <h1 className="btn btn-outline btn-accent text-xl ">Food App</h1>
      </div>
      <div className="right text-bold">
        <ul className="flex gap-20 justify-center items-center">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />{" "}
                </svg>
                {/* <span className="badge badge-sm indicator-item">8</span> */}
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
