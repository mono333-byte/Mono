import { ArrowLeft, CreditCard, Calendar } from 'lucide-react'

export default function BookingCreditHub({ setCurrentView }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => setCurrentView('hub')}
          className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Hub
        </button>

        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
          <CreditCard className="w-10 h-10" />
          Booking & Credit Hub
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-600 rounded-lg p-3">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Corporate Housing</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Browse available corporate housing opportunities tailored to your needs.
            </p>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
              Book Now
            </button>
          </div>

          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-600 rounded-lg p-3">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Credit Analysis</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Advanced credit scoring and underwriting (740+ FICO). Get instant analysis.
            </p>
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition">
              Run Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
