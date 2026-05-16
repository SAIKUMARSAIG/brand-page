// import React from "react";

// import contact from "../assets/contact.png";

// function Contact() {
//   return (
//     <div className="px-4 md:px-10 my-10">
//       <h1 className="font-extrabold text-5xl my-4">CONTACT US</h1>
//       <h3>
//         LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
//         WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN
//         REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
//         EMAIL, OR SOCIAL MEDIA.
//       </h3>
//       <div className="flex justify-between items-center">
//         <div className="max-w-2/3">
//             <div className="my-2 flex  items-center gap-4">
//                 <button className="bg-black px-5 py-2 text-white">VIA SUPPORT CHART</button>
//                 <button className="bg-black px-5 py-2 text-white">VIA CALL</button>
//             </div>
//           <fieldset>
//             <legend>EMail:</legend>
//             {/* <label htmlFor=""></label> */}
//           </fieldset>

//           <textarea
//             placeholder="TEXT"
//             rows="5"
//             className="w-full border border-gray-400 px-3 py-2 outline-none focus:border-black resize-none"
//           />

//           <button className="bg-black text-white px-6 py-2">SUBMIT</button>
//         </div>
//         <div className="max-w-1/3">
//           <img src={contact} alt="" />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Contact;



import React from "react";
import contact from "../assets/contact.png";

function Contact() {
  return (
    <div className="px-4 md:px-10 my-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-extrabold text-4xl md:text-5xl mb-4">
          CONTACT US
        </h1>

        <p className="text-gray-700 max-w-3xl mb-10">
          LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN
          REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
          EMAIL, OR SOCIAL MEDIA.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-2/3 w-full">
            <div className="flex flex-wrap gap-4 mb-6">
              <button className="bg-black text-white px-6 py-2 font-semibold hover:bg-gray-800 transition">
                VIA SUPPORT CHAT
              </button>
              <button className="bg-black text-white px-6 py-2 font-semibold hover:bg-gray-800 transition">
                VIA CALL
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="E-Mail"
                className="w-full border border-gray-400 px-4 py-2 outline-none focus:border-black"
              />

              <textarea
                placeholder="TEXT"
                rows="5"
                className="w-full border border-gray-400 px-4 py-2 outline-none focus:border-black resize-none"
              />

              <button className="bg-black text-white px-8 py-2 font-semibold hover:bg-gray-800 transition">
                SUBMIT
              </button>
            </div>
          </div>

          <div className="md:w-1/3 w-full flex justify-center">
            <img src={contact} alt="Contact Support" className="max-w-sm w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
