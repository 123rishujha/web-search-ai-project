// import { useState } from "react";

// const InputBar = ({ currentMessage, setCurrentMessage, onSubmit }) => {
//   const handleChange = (e) => {
//     setCurrentMessage(e.target.value);
//   };

//   return (
//     <form onSubmit={onSubmit} className="p-4 bg-white">
//       <div className="flex items-center bg-[#F9F9F5] rounded-full p-3 shadow-md border border-gray-200">
//         <input
//           type="text"
//           placeholder="Type a message"
//           value={currentMessage}
//           onChange={handleChange}
//           className="flex-grow px-4 py-2 bg-transparent focus:outline-none text-gray-700"
//         />

//         <button
//           type="submit"
//           className="bg-gradient-to-r from-teal-500 to-teal-400 hover:from-teal-600 hover:to-teal-500 rounded-full p-3 ml-2 shadow-md transition-all duration-200 group"
//         >
//           <svg
//             className="w-6 h-6 text-white transform rotate-45 group-hover:scale-110 transition-transform duration-200"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
//             ></path>
//           </svg>
//         </button>
//       </div>
//     </form>
//   );
// };

// export default InputBar;

const InputBar = ({ currentMessage, setCurrentMessage, onSubmit }) => {
  const handleChange = (e) => {
    setCurrentMessage(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit(e);
    }
  };

  const handleClick = (e) => {
    if (currentMessage.trim()) {
      onSubmit(e);
    }
  };

  return (
    <div className="p-5 bg-gradient-to-t from-white to-gray-50/50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center bg-white rounded-2xl p-2 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 focus-within:ring-2 focus-within:ring-teal-400 focus-within:border-teal-400">
          <input
            type="text"
            placeholder="Type your message..."
            value={currentMessage}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="flex-grow px-5 py-3 bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-base"
          />

          <button
            onClick={handleClick}
            disabled={!currentMessage.trim()}
            className="bg-gradient-to-br from-teal-500 via-teal-500 to-teal-600 hover:from-teal-600 hover:via-teal-600 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed rounded-xl p-3 ml-2 shadow-md hover:shadow-lg transition-all duration-200 group transform hover:scale-105 active:scale-95"
          >
            <svg
              className="w-6 h-6 text-white transform rotate-45 group-hover:rotate-90 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputBar;
