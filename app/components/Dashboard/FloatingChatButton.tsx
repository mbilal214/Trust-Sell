"use client";

import React, { useState, useEffect } from "react";

interface Message {
  id: number;
  sender: string;
  text: string;
  timestamp: string;
}

interface Conversation {
  id: number;
  participant: string; // e.g., "Seller" or "Support"
  messages: Message[];
}

const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  // All conversations (dummy data for now)
  const [conversations, setConversations] = useState<Conversation[]>([]);
  // Currently active conversation (if null, show list)
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  // Input state for new messages (in active conversation)
  const [reply, setReply] = useState<string>("");

  // Load dummy conversations on mount
  useEffect(() => {
    const dummyConversations: Conversation[] = [
      {
        id: 1,
        participant: "Seller",
        messages: [
          {
            id: 1,
            sender: "Seller",
            text: "Hi there! I have an offer on the item you viewed.",
            timestamp: new Date().toISOString(),
          },
          {
            id: 2,
            sender: "You",
            text: "That sounds interesting! Can you share the details?",
            timestamp: new Date().toISOString(),
          },
        ],
      },
      {
        id: 2,
        participant: "Support",
        messages: [
          {
            id: 1,
            sender: "Support",
            text: "Hello, how may we help you today?",
            timestamp: new Date().toISOString(),
          },
        ],
      },
    ];
    setConversations(dummyConversations);
  }, []);

  // Toggle chat open or closed
  const toggleChat = () => {
    setIsOpen(!isOpen);
    // When closing, also clear any active conversation.
    if (isOpen) {
      setActiveConv(null);
      setReply("");
    }
  };

  // When a conversation preview is clicked, open that conversation
  const openConversation = (conv: Conversation) => {
    setActiveConv(conv);
  };

  // Handle sending a reply in the active conversation
  const sendReply = () => {
    if (!reply.trim() || !activeConv) return;

    const newMsg: Message = {
      id: activeConv.messages.length + 1,
      sender: "You",
      text: reply,
      timestamp: new Date().toISOString(),
    };

    // Update the active conversation
    const updatedConv = {
      ...activeConv,
      messages: [...activeConv.messages, newMsg],
    };
    // Update the conversations array
    setConversations((prev) =>
      prev.map((conv) => (conv.id === activeConv.id ? updatedConv : conv))
    );
    // Update the active state and clear reply input.
    setActiveConv(updatedConv);
    setReply("");
  };

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-24 right-4 w-80 bg-white shadow-lg rounded-lg p-4 z-50">
          {activeConv ? (
            // Active conversation view
            <div>
              <div className="flex items-center mb-3">
                <button
                  onClick={() => setActiveConv(null)}
                  className="mr-2 text-blue-600 hover:underline"
                >
                  &larr; Back
                </button>
                <h3 className="text-lg font-bold text-gray-800">
                  {activeConv.participant}
                </h3>
              </div>
              <div className="max-h-60 overflow-y-auto mb-3 border p-2 rounded">
                {activeConv.messages.map((msg) => (
                  <div key={msg.id} className="mb-2">
                    <p className="text-sm">
                      <span className="font-semibold">{msg.sender}:</span>{" "}
                      {msg.text}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Type your reply..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  className="flex-grow border rounded-l px-2 py-1 text-sm focus:outline-none"
                />
                <button
                  onClick={sendReply}
                  className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700"
                >
                  Send
                </button>
              </div>
            </div>
          ) : (
            // Conversation list view
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-bold text-gray-800">Conversations</h3>
                <button
                  onClick={toggleChat}
                  className="text-gray-600 hover:text-gray-800"
                >
                  ✕
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {conversations.map((conv) => {
                  // Get the last message preview for each conversation
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  return (
                    <div
                      key={conv.id}
                      className="p-2 border-b cursor-pointer hover:bg-gray-100"
                      onClick={() => openConversation(conv)}
                    >
                      <p className="font-semibold">{conv.participant}</p>
                      <p className="text-sm text-gray-600">
                        {lastMsg.sender}: {lastMsg.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating Chat Button with a modern chat icon */}
      <button
        onClick={toggleChat}
        className="fixed bottom-4 right-4 bg-blue-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-50 hover:bg-blue-700"
        aria-label="Open Chat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          stroke="currentColor"
          className="w-8 h-8"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h12a2 2 0 012 2z"
          />
        </svg>
      </button>
    </>
  );
};

export default FloatingChat;
