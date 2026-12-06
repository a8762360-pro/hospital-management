import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaTimes, FaPaperPlane, FaRobot } from 'react-icons/fa';
import UseAuth from '../hook/UseAuth';
import useAxiosSecure from '../hook/UseAxiosSeceure';

const ChatbotWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState([
        {
            senderEmail: 'medin-ai',
            sms: 'Hello! How can I help you with MEDIN Hospital services today?',
            timestamp: new Date().toISOString()
        }
    ]);

    const auth = UseAuth?.() || {};
    const user = auth?.user;
    const axiosSecure = useAxiosSecure?.();
    const bottomRef = useRef(null);

    const chatId = user?.name && user?.phone ? `ai${user.name}${user.phone}` : null;

    // ডাটাবেজ থেকে পুরনো মেসেজ লোড করা
    useEffect(() => {
        if (!chatId || !axiosSecure) return;

        axiosSecure
            .get(`/api/chat/${chatId}`)
            .then((res) => {
                const dbMessages = res.data?.data?.messages;
                if (Array.isArray(dbMessages) && dbMessages.length > 0) {
                    setMessages(dbMessages);
                }
            })
            .catch((err) => {
                console.error('Failed to load chat history:', err);
            });
    }, [chatId, axiosSecure]);

    // নতুন মেসেজ এলে নিচে স্ক্রল করা
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loading, isOpen]);

    const formatTime = (isoString) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userText = input.trim();
        const currentEmail = user?.email || 'Guest';
        setInput('');

        const optimisticUserMsg = {
            senderEmail: currentEmail,
            sms: userText,
            timestamp: new Date().toISOString()
        };

        setMessages((prev) => [...prev, optimisticUserMsg]);
        setLoading(true);

        try {
            const res = await axiosSecure.post('/api/chat', {
                message: userText,
                userEmail: currentEmail,
                chat_id: chatId
            });

            if (res.data?.reply) {
                const botMsg = {
                    senderEmail: 'medin-ai',
                    sms: res.data.reply,
                    timestamp: new Date().toISOString()
                };
                setMessages((prev) => [...prev, botMsg]);
            }
        } catch (error) {
            console.error('Chat Error:', error);
            setMessages((prev) => [
                ...prev,
                {
                    senderEmail: 'medin-ai',
                    sms: 'Sorry, I am having trouble connecting right now.',
                    timestamp: new Date().toISOString()
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {isOpen && (
                <div className="w-80 sm:w-96 h-[460px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3.5 flex justify-between items-center shadow-sm">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                                <FaRobot className="text-base text-white" />
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5">
                                    <span className="font-semibold text-sm tracking-wide">MEDIN AI</span>
                                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                                </div>
                                <p className="text-[11px] text-blue-100">Healthcare & Appointment Assistant</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
                            aria-label="Close chat"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/90 text-xs">
                        {messages.map((msg, index) => {
                            const isBot = msg.senderEmail === 'medin-ai';

                            return (
                                <div
                                    key={index}
                                    className={`flex flex-col max-w-[82%] ${
                                        isBot ? 'mr-auto items-start' : 'ml-auto items-end'
                                    }`}
                                >
                                    {/* <span className="text-[10px] text-slate-400 mb-1 px-1">
                                        {isBot ? 'MEDIN AI' : 'You'}
                                    </span> */}

                                    <div
                                        className={`px-3.5 py-2.5 rounded-2xl leading-relaxed shadow-sm whitespace-pre-line ${
                                            isBot
                                                ? 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs'
                                                : 'bg-blue-600 text-white rounded-tr-xs'
                                        }`}
                                    >
                                        {msg.sms}
                                    </div>

                                    {msg.timestamp && (
                                        <span className="text-[10px] text-slate-400 mt-1 px-1">
                                            {formatTime(msg.timestamp)}
                                        </span>
                                    )}
                                </div>
                            );
                        })}

                        {loading && (
                            <div className="flex flex-col mr-auto items-start max-w-[80%]">
                                <span className="text-[10px] text-slate-400 mb-1 px-1">MEDIN AI</span>
                                <div className="bg-white border border-slate-200 px-3.5 py-2.5 rounded-2xl rounded-tl-xs text-slate-500 italic shadow-sm flex items-center gap-1.5">
                                    <span>Thinking</span>
                                    <span className="animate-bounce">.</span>
                                    <span className="animate-bounce [animation-delay:150ms]">.</span>
                                    <span className="animate-bounce [animation-delay:300ms]">.</span>
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef} />
                    </div>

                    {/* Input Form */}
                    <form
                        onSubmit={handleSend}
                        className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about doctors, symptoms, or appointments..."
                            className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
                        />
                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className="bg-blue-600 text-white p-2.5 rounded-xl text-xs font-semibold hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none shadow-sm"
                            aria-label="Send message"
                        >
                            <FaPaperPlane />
                        </button>
                    </form>
                </div>
            )}

            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-xl"
                    aria-label="Open MEDIN AI chat"
                >
                    <FaComments />
                </button>
            )}
        </div>
    );
};

export default ChatbotWidget;