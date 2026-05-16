import React, { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex flex-row justify-between items-center gap-4 px-10 py-4 mx-auto cursor-pointer">
        <div>
          <h1 className="text-2xl font-medium ">NIKE</h1>
        </div>
        <div className="hidden md:flex">
          <ul className="flex md:flex-row justify-between items-center gap-4  font-semibold">
            <li>MENU</li>
            <li>LOCATION</li>
            <li>ABOUT</li>
            <li>CONTACT</li>
          </ul>
        </div>
        <div>
          <button className="hidden md:flex bg-red-500 px-6 py-2 text-white">
            LOGIN
          </button>
        </div>

        <button
          className="md:hidden text-2xl font-bold"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen? 'X':'☰'}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col justify-between items-center md:hidden bg-gray-200 pt-2 gap-2">
          <div>
            <ul className="flex flex-col justify-between items-center gap-4 font-semibold">
              <li>MENU</li>
              <li>LOCATION</li>
              <li>ABOUT</li>
              <li>CONTACT</li>
            </ul>
          </div>
          <div>
            <button className="bg-red-500 px-6 py-2 text-white">
            LOGIN
          </button>
          </div>
        </div>
      )}
    </>
  );
};

export default NavBar;



