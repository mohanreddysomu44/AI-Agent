import React, { useState } from 'react';
import axios from 'axios';

function Personalai() {
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/chat', { message: prompt });
      const reply = res.data.reply;

      setResponses([{ prompt, reply }, ...responses]);
      setPrompt('');
    } catch (error) {
      console.error('Error:', error);
      setResponses([{ prompt, reply: '❌ Something went wrong. Try again later.' }, ...responses]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white flex flex-col items-center px-4 py-10">
      <div className="max-w-2xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl sm:text-5xl font-extrabold">💬 Personal AI Assistant</h1>
          <p className="text-purple-200 text-base sm:text-lg">Ask anything and get instant, intelligent answers.</p>
        </div>

        {/* Prompt Input */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-lg shadow hover:bg-indigo-100 transition duration-300"
          >
            {loading ? 'Thinking...' : 'Ask'}
          </button>
        </form>

        {/* Response Panel */}
        <div className="bg-white/10 rounded-xl border border-white/20 p-6 max-h-[400px] overflow-y-auto space-y-4 shadow-inner">
          {responses.length === 0 ? (
            <p className="text-purple-200 text-center">Your responses will appear here...</p>
          ) : (
            responses.map((res, index) => (
              <div key={index} className="bg-white/5 p-4 rounded-lg">
                <p className="text-sm text-pink-200 mb-1">🧑 You: {res.prompt}</p>
                <p className="text-purple-100">🤖 AI: {res.reply}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Personalai;