    // import React from "react";
    // import NavBar from "../layout/NavBar";
    // import shoe from "../assets/shoe.png";

    // function Brand() {
    // return (
    //     <div className="mx-4 md:mx-10 ">
    //     <NavBar></NavBar>

    //     <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-5">
    //         <div className="max-w-1/2 md:ml-10">
    //         <h1 className="text-7xl font-extrabold mb-2">
    //             YOUR FEET <br /> DESERVE <br />
    //             THE BEST
    //         </h1>

    //         <p className="max-w-xl mb-5">
    //             YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
    //             SHOES. YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH
    //             OUR SHOES.
    //         </p>

    //         <div className="flex md:flex-row justify-start items-center gap-5">
    //                 <button className="bg-red-600 text-white px-4 py-2 cursor-pointer">SHOP NOW</button>
    //                 <button className="px-4 py-2 border-1 border-black hover:bg-black hover:text-white transition-all duration-700">Category</button>
    //         </div>
    //         </div>
    //         <div className="max-w-1/2">
    //         <img src={shoe} alt="" className="w-full h-full" />
    //         </div>
    //     </div>
    //     </div>
    // );
    // }

    // export default Brand;




    import React from "react";
import NavBar from "../layout/NavBar";
import shoe from "../assets/shoe.png";

function Brand() {
  return (
    <div className="px-4 md:px-10">
      <NavBar />

      <div className="flex flex-col md:flex-row items-center justify-between gap-10 py-12">
        <div className="md:w-1/2">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            YOUR FEET <br />
            DESERVE <br />
            THE BEST
          </h1>

          <p className="max-w-xl text-gray-700 mb-8">
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES. YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH
            OUR SHOES.
          </p>

          <div className="flex gap-4">
            <button className="bg-red-600 text-white px-6 py-2 font-semibold hover:bg-red-700 transition">
              SHOP NOW
            </button>
            <button className="px-6 py-2 border border-black font-semibold hover:bg-black hover:text-white transition">
              CATEGORY
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img src={shoe} alt="Shoe" className="max-w-md w-full" />
        </div>
      </div>
    </div>
  );
}

export default Brand;
