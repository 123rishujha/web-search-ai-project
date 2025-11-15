import { Message, SearchInfo } from "@/app/page";
import React, { useRef, useEffect } from "react";

interface messageProp {
  messages: Message[];
}

const PremiumTypingAnimation = () => {
  return (
    <div className="flex items-center">
      <div className="flex items-center space-x-1.5">
        <div
          className="w-2 h-2 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full animate-bounce"
          style={{ animationDuration: "1.4s", animationDelay: "0ms" }}
        ></div>
        <div
          className="w-2 h-2 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full animate-bounce"
          style={{ animationDuration: "1.4s", animationDelay: "200ms" }}
        ></div>
        <div
          className="w-2 h-2 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full animate-bounce"
          style={{ animationDuration: "1.4s", animationDelay: "400ms" }}
        ></div>
      </div>
    </div>
  );
};

const SearchStages = ({ searchInfo }: { searchInfo: SearchInfo }) => {
  if (!searchInfo || !searchInfo.stages || searchInfo.stages.length === 0)
    return null;

  return (
    <div className="mb-4 mt-1 relative pl-5">
      <div className="flex flex-col space-y-5 text-sm text-gray-700">
        {/* Searching Stage */}
        {searchInfo.stages.includes("searching") && (
          <div className="relative animate-fadeIn">
            <div className="absolute -left-[18px] top-1.5 w-3 h-3 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full z-10 shadow-lg animate-pulse"></div>

            {searchInfo.stages.includes("reading") && (
              <div className="absolute -left-[9px] top-4 w-0.5 h-[calc(100%+1.25rem)] bg-gradient-to-b from-teal-300 via-teal-200 to-transparent"></div>
            )}

            <div className="flex flex-col">
              <span className="font-semibold mb-2.5 ml-2 text-gray-800 flex items-center">
                <svg
                  className="w-4 h-4 mr-2 text-teal-500 animate-spin"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
                Searching the web
              </span>

              <div className="flex flex-wrap gap-2 pl-2 mt-1">
                <div className="bg-white text-xs px-4 py-2 rounded-lg border border-gray-200 shadow-sm inline-flex items-center hover:shadow-md transition-shadow duration-200">
                  <svg
                    className="w-3.5 h-3.5 mr-2 text-teal-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    ></path>
                  </svg>
                  <span className="font-medium text-gray-700">
                    {searchInfo.query}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reading Stage */}
        {searchInfo.stages.includes("reading") && (
          <div className="relative animate-fadeIn">
            <div className="absolute -left-[18px] top-1.5 w-3 h-3 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full z-10 shadow-lg animate-pulse"></div>

            <div className="flex flex-col">
              <span className="font-semibold mb-2.5 ml-2 text-gray-800 flex items-center">
                <svg
                  className="w-4 h-4 mr-2 text-teal-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  ></path>
                </svg>
                Reading sources
              </span>

              {searchInfo.urls && searchInfo.urls.length > 0 && (
                <div className="pl-2 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(searchInfo.urls) ? (
                      searchInfo.urls.map((url: string, index: number) => (
                        <div
                          key={index}
                          className="bg-white text-xs px-3 py-2 rounded-lg border border-gray-200 shadow-sm truncate max-w-[220px] transition-all duration-200 hover:shadow-md hover:border-teal-300 hover:bg-teal-50 cursor-pointer group"
                        >
                          <span className="text-gray-600 group-hover:text-teal-700 font-medium">
                            {typeof url === "string"
                              ? url
                              : JSON.stringify(url).substring(0, 30)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="bg-white text-xs px-3 py-2 rounded-lg border border-gray-200 shadow-sm truncate max-w-[220px] transition-all duration-200 hover:shadow-md hover:border-teal-300">
                        {typeof searchInfo.urls === "string"
                          ? searchInfo.urls.substring(0, 30)
                          : JSON.stringify(searchInfo.urls).substring(0, 30)}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Writing Stage */}
        {searchInfo.stages.includes("writing") && (
          <div className="relative animate-fadeIn">
            <div className="absolute -left-[18px] top-1.5 w-3 h-3 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full z-10 shadow-lg animate-pulse"></div>
            <span className="font-semibold pl-2 text-gray-800 flex items-center">
              <svg
                className="w-4 h-4 mr-2 text-teal-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                ></path>
              </svg>
              Writing answer
            </span>
          </div>
        )}

        {/* Error Message */}
        {searchInfo.stages.includes("error") && (
          <div className="relative animate-fadeIn">
            <div className="absolute -left-[18px] top-1.5 w-3 h-3 bg-gradient-to-br from-red-400 to-red-500 rounded-full z-10 shadow-lg"></div>
            <span className="font-semibold text-red-600 flex items-center">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
              Search error
            </span>
            <div className="pl-4 text-xs text-red-500 mt-2 bg-red-50 p-2 rounded border border-red-200">
              {searchInfo.error || "An error occurred during search."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const MessageArea = ({ messages }: messageProp) => {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div
      className="flex-grow overflow-y-auto bg-gradient-to-b from-[#FCFCF8] to-[#F9F9F5] border-b border-gray-100"
      style={{ minHeight: 0 }}
    >
      <div className="max-w-4xl mx-auto p-6">
        {messages.map((message: Message, index: number) => (
          <div
            key={message.id}
            className={`flex ${
              message.isUser ? "justify-end" : "justify-start"
            } mb-6 animate-fadeIn`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex flex-col max-w-lg">
              {!message.isUser && message.searchInfo && (
                <SearchStages searchInfo={message.searchInfo} />
              )}

              <div
                className={`rounded-2xl py-3.5 px-5 transition-all duration-300 ${
                  message.isUser
                    ? "bg-gradient-to-br from-[#5E507F] via-[#5A4D7B] to-[#4A3F71] text-white rounded-br-sm shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                    : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm shadow-md hover:shadow-lg"
                }`}
              >
                {message.isLoading ? (
                  <PremiumTypingAnimation />
                ) : (
                  <div className="leading-relaxed">
                    {message.content || (
                      <span className="text-gray-400 text-xs italic">
                        Waiting for response...
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default MessageArea;
