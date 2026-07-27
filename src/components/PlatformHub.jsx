import { BarChart3, Home, Zap, Users, Brain } from 'lucide-react'

export default function PlatformHub({ setCurrentView }) {
  const modules = [
    {
      id: 'booking',
      title: 'Booking & Credit Hub',
      description: 'Corporate housing bookings & credit underwriting (740+)',
      icon: Home,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 'ai',
      title: 'AI Command Center',
      description: 'Advanced AI-powered operations and analytics',
      icon: Brain,
      color: 'from-purple-500 to-pink-600',
    },
    {
      id: 'scripts',
      title: 'Pitch Scripts',
      description: 'Automated pitch scripts and templates',
      icon: Zap,
      color: 'from-orange-500 to-red-600',
    },
    {
      id: 'directory',
      title: 'Member Directory',
      description: 'Browse and manage community members',
      icon: Users,
      color: 'from-emerald-500 to-teal-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-3 flex items-center gap-3">
            <BarChart3 className="w-10 h-10" />
            Platform Hub
          </h1>
          <p className="text-gray-400 text-lg">
            Access all your monolith portal tools and services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((module) => {
            const IconComponent = module.icon
            return (
              <button
                key={module.id}
                onClick={() => setCurrentView(module.id)}
                className="group bg-gray-800 rounded-xl p-6 hover:shadow-2xl transition duration-300 transform hover:scale-105 border border-gray-700 hover:border-gray-600"
              >
                <div className={`bg-gradient-to-br ${module.color} rounded-lg p-4 w-fit mb-4 group-hover:scale-110 transition`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 text-left">
                  {module.title}
                </h3>
                <p className="text-gray-400 text-left">
                  {module.description}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
