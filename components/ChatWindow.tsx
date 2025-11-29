"use client";

import { useMock } from "@/lib/context/MockContext";
import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { clsx } from "clsx";

export default function ChatWindow() {
    const { user, messages, sendMessage } = useMock();
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        sendMessage(input);
        setInput("");
    };

    return (
        <div className="flex h-[calc(100vh-10rem)] flex-col rounded-xl border bg-white shadow-sm">
            <div className="border-b p-4">
                <h2 className="font-semibold text-gray-900">
                    Chat with {user?.role === 'student' ? 'Monitor' : 'Student'}
                </h2>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => {
                    const isMe = msg.senderId === user?.role; // Simplified logic: senderId matches role
                    return (
                        <div
                            key={msg.id}
                            className={clsx(
                                "flex w-full",
                                isMe ? "justify-end" : "justify-start"
                            )}
                        >
                            <div
                                className={clsx(
                                    "max-w-[70%] rounded-lg px-4 py-2",
                                    isMe
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-100 text-gray-900"
                                )}
                            >
                                <p>{msg.text}</p>
                                <p className={clsx("mt-1 text-xs", isMe ? "text-blue-100" : "text-gray-500")}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <form onSubmit={handleSend} className="border-t p-4 flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                />
                <button
                    type="submit"
                    className="flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
}
