import React from "react";
import ChatMessage from "./ChatMessage";

const LiveChat = () => {
  return (
    <div className="flex flex-col w-full h-[500px] sm:h-[550px] md:h-[600px] bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden">
      
      <div className="px-4 py-2 border-b border-gray-200 bg-gray-50 font-semibold text-gray-700 text-sm sm:text-base">
        Live Chat
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        <ChatMessage
          name="Sachin Kushwaha"
          message="Hello everyone! 👋 Welcome to the stream!"
        />
        <ChatMessage
          name="John Doe"
          message="Hey Sachin, great to see you here 😄"
        />
        <ChatMessage
          name="Viewer123"
          message="That video was awesome 🔥🔥🔥"
        />
      </div>

  
      <div className="border-t border-gray-200 bg-gray-50 px-3 py-2">
        <input
          type="text"
          placeholder="Send a message..."
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400"
        />
      </div>
    </div>
  );
};

export default LiveChat;
