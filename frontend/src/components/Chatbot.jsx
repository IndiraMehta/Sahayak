import React, { useState, useEffect, useRef } from "react";

function Chatbot() {
  const [userInput, setUserInput] = useState("");
  const [chat, setChat] = useState([]);
  const chatEndRef = useRef(null); // Ref to auto-scroll

  // Function to auto-scroll to the bottom
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Auto-scroll whenever the chat state updates
  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async () => {
    const trimmedInput = userInput.trim();
    if (!trimmedInput) return;

    // Add user message
    setChat((prev) => [...prev, { sender: "user", text: trimmedInput }]);
    setUserInput(""); // Clear input immediately

    try {
      // Send to FastAPI backend
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmedInput }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      
      const data = await response.json();

      // Add AI response
      setChat((prev) => [...prev, { sender: "ai", text: data.response }]);
    } catch (error) {
      console.error("Error talking to backend:", error);
      setChat((prev) => [...prev, { sender: "ai", text: "⚠️ Server error. Please try again later." }]);
    }
  };

  // Send message on 'Enter' key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Prevent new line in input
      sendMessage();
    }
  };

  return (
    // Outer container: changed to flex-col to stack card and credit
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100 p-4">
      {/* Main Chatbot container */}
      <div className="flex flex-col w-full max-w-lg h-[80vh] bg-white rounded-lg shadow-xl overflow-hidden">
        
        {/* === HEADING === */}
        <div className="border-b border-gray-200 p-4">
          <h2 className="text-xl font-semibold text-center text-gray-800">
            Helpline Chatbot
          </h2>
        </div>
        {/* ================= */}

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {chat.map((msg, i) => {
            const isUser = msg.sender === "user";
            const isError = !isUser && msg.text.startsWith("⚠️");

            // Dynamic classes for alignment and bubble colors
            const alignClass = isUser ? "justify-end" : "justify-start";
            let bubbleClass = "max-w-xs md:max-w-md px-4 py-3 rounded-lg shadow-md ";

            if (isUser) {
              bubbleClass += "bg-blue-500 text-white";
            } else if (isError) {
              bubbleClass += "bg-red-100 text-red-700"; // Specific error style
            } else {
              bubbleClass += "bg-gray-200 text-gray-800"; // Normal AI
            }

            return (
              <div key={i} className={`flex ${alignClass}`}>
                <div className={bubbleClass}>{msg.text}</div>
              </div>
            );
          })}
          {/* Empty div to mark the end for auto-scrolling */}
          <div ref={chatEndRef} />
        </div>

        {/* Input Box */}
        <div className="flex items-center p-4 border-t border-gray-200 bg-white">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown} // Send on Enter
            placeholder="Type your message..."
            className="flex-1 border-none rounded-lg py-2 px-4 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
          />
          <button
            onClick={sendMessage}
            className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {/* Send Icon (Paper Plane) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.875L6 12Zm0 0h12.75"
              />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Credit line, styled to sit below the card */}
      <p className="text-gray-500 text-sm mt-4">Made by Indira Mehta ❤️ </p>
    </div>
  );
}

export default Chatbot;
// import React, { useState, useEffect, useRef } from "react";

// function Chatbot() {
//   const [userInput, setUserInput] = useState("");
//   const [chat, setChat] = useState([]);
//   const chatEndRef = useRef(null); // Ref to auto-scroll

//   // Function to auto-scroll to the bottom
//   const scrollToBottom = () => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   // Auto-scroll whenever the chat state updates
//   useEffect(() => {
//     scrollToBottom();
//   }, [chat]);

//   const sendMessage = async () => {
//     const trimmedInput = userInput.trim();
//     if (!trimmedInput) return;

//     // Add user message
//     setChat((prev) => [...prev, { sender: "user", text: trimmedInput }]);
//     setUserInput(""); // Clear input immediately

//     try {
//       // Send to FastAPI backend
//       const response = await fetch("http://127.0.0.1:8000/chat", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: trimmedInput }),
//       });

//       if (!response.ok) {
//         throw new Error("Network response was not ok");
//       }
      
//       const data = await response.json();

//       // Add AI response
//       setChat((prev) => [...prev, { sender: "ai", text: data.response }]);
//     } catch (error) {
//       console.error("Error talking to backend:", error);
//       setChat((prev) => [...prev, { sender: "ai", text: "⚠️ Server error. Please try again later." }]);
//     }
//   };

//   // Send message on 'Enter' key press
//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault(); // Prevent new line in input
//       sendMessage();
//     }
//   };

//   return (
//     // Outer container to center the chatbot on the page
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       {/* Main Chatbot container */}
//       <div className="flex flex-col w-full max-w-lg h-[80vh] bg-white rounded-lg shadow-xl overflow-hidden">
        
//         {/* === HEADING ADDED HERE === */}
//         <div className="border-b border-gray-200 p-4">
//           <h2 className="text-xl font-semibold text-center text-gray-800">
//             Helpline Chatbot
//           </h2>
//         </div>
//         {/* ========================== */}

//         {/* Chat History */}
//         <div className="flex-1 overflow-y-auto p-6 space-y-4">
//           {chat.map((msg, i) => {
//             const isUser = msg.sender === "user";
//             const isError = !isUser && msg.text.startsWith("⚠️");

//             // Dynamic classes for alignment and bubble colors
//             const alignClass = isUser ? "justify-end" : "justify-start";
//             let bubbleClass = "max-w-xs md:max-w-md px-4 py-3 rounded-lg shadow-md ";

//             if (isUser) {
//               bubbleClass += "bg-blue-500 text-white";
//             } else if (isError) {
//               bubbleClass += "bg-red-100 text-red-700"; // Specific error style
//             } else {
//               bubbleClass += "bg-gray-200 text-gray-800"; // Normal AI
//             }

//             return (
//               <div key={i} className={`flex ${alignClass}`}>
//                 <div className={bubbleClass}>{msg.text}</div>
//               </div>
//             );
//           })}
//           {/* Empty div to mark the end for auto-scrolling */}
//           <div ref={chatEndRef} />
//         </div>

//         {/* Input Box */}
//         <div className="flex items-center p-4 border-t border-gray-200 bg-white">
//           <input
//             type="text"
//             value={userInput}
//             onChange={(e) => setUserInput(e.target.value)}
//             onKeyDown={handleKeyDown} // Send on Enter
//             placeholder="Type your message..."
//             className="flex-1 border-none rounded-lg py-2 px-4 mr-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100"
//           />
//           <button
//             onClick={sendMessage}
//             className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             {/* Send Icon (Paper Plane) */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//               className="w-6 h-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.875L6 12Zm0 0h12.75"
//               />
//             </svg>
//           </button>
//         </div>
//       </div>
//       <p>Made by Indira Mehta</p>
//     </div>
//   );
// }

// export default Chatbot;