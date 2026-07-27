import { ArrowLeft, BookOpen, Copy, Play } from 'lucide-react'
import { useState } from 'react'

export default function PitchScripts({ setCurrentView }) {
  const scripts = [
    {
      id: 1,
      title: 'Corporate Housing Pitch',
      category: 'Housing',
      content: 'Discover premium corporate housing solutions designed for executives and professionals. Our portfolio includes luxury apartments, furnished homes, and serviced accommodations in prime locations.',
    },
    {
      id: 2,
      title: 'Investment Opportunity',
      category: 'Investment',
      content: 'Join our exclusive investment platform offering vetted opportunities in real estate, startups, and alternative investments. Minimum investment: $50,000. Expected returns: 8-15% annually.',
    },
    {
      id: 3,
      title: 'Membership Benefits',
      category: 'Membership',
      content: 'Unlock premium benefits with tiered membership. Platinum members enjoy concierge services, priority booking, and exclusive networking events.',
    },
  ]

  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = (id) => {
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setCurrentView('hub')}
          className="flex items-center gap-2 text-orange-400 hover:text-orange-300 mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Hub
        </button>

        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
          <BookOpen className="w-10 h-10" />
          Pitch Scripts Library
        </h1>

        <div className="space-y-6">
          {scripts.map((script) => (
            <div key={script.id} className="bg-gray-800 rounded-xl border border-gray-700 p-6 hover:border-gray-600 transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{script.title}</h3>
                  <span className="inline-block bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {script.category}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {script.content}
              </p>

              <div className="flex gap-3">
                <button className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                  <Play className="w-4 h-4" />
                  Practice
                </button>
                <button
                  onClick={() => handleCopy(script.id)}
                  className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition"
                >
                  <Copy className="w-4 h-4" />
                  {copiedId === script.id ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
