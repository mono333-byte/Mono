import { ArrowLeft, Brain, BarChart3, Zap } from 'lucide-react'
import { useState } from 'react'

export default function AICommandCenter({ setCurrentView }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to the AI Command Center. How can I assist you today?' }
  ])
  const [input, setInput] = useState('')

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!input.trim()) return

    setMessages([...messages, { role: 'user', content: input }])
    setInput('')
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Processing your request... This is a simulated response. Connect to Firebase and your AI service for real responses.'
      }])
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8 flex flex-col">
      <div className="max-w-4xl mx-auto w-full flex flex-col h-screen">
        <button
          onClick={() => setCurrentView('hub')}
          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Hub
        </button>

        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
          <Brain className="w-10 h-10" />
          AI Command Center
        </h1>

        <div className="flex-1 bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6 overflow-y-auto">
          <div className="space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs lg:max-w-md rounded-lg p-4 ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-200'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
