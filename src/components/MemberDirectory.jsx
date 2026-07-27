import { ArrowLeft, Users, Search, Mail, Phone } from 'lucide-react'
import { useState } from 'react'

export default function MemberDirectory({ setCurrentView }) {
  const [searchTerm, setSearchTerm] = useState('')

  const members = [
    { id: 1, name: 'Alex Johnson', tier: 'Platinum', email: 'alex@example.com', phone: '(555) 123-4567', joinDate: '2023-01-15' },
    { id: 2, name: 'Sarah Smith', tier: 'Gold', email: 'sarah@example.com', phone: '(555) 234-5678', joinDate: '2023-03-20' },
    { id: 3, name: 'Michael Chen', tier: 'Silver', email: 'michael@example.com', phone: '(555) 345-6789', joinDate: '2023-06-10' },
    { id: 4, name: 'Emma Wilson', tier: 'Platinum', email: 'emma@example.com', phone: '(555) 456-7890', joinDate: '2023-02-05' },
  ]

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Platinum':
        return 'bg-blue-600'
      case 'Gold':
        return 'bg-yellow-600'
      case 'Silver':
        return 'bg-gray-600'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => setCurrentView('hub')}
          className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 mb-8 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Hub
        </button>

        <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
          <Users className="w-10 h-10" />
          Member Directory
        </h1>

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search members by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800 text-white rounded-lg pl-12 pr-4 py-3 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-6 font-semibold text-gray-300">Name</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-300">Membership Tier</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-300">Email</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-300">Phone</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-300">Member Since</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-gray-700 hover:bg-gray-800 transition">
                  <td className="py-4 px-6 text-white font-medium">{member.name}</td>
                  <td className="py-4 px-6">
                    <span className={`${getTierColor(member.tier)} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                      {member.tier}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-400 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {member.email}
                  </td>
                  <td className="py-4 px-6 text-gray-400 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {member.phone}
                  </td>
                  <td className="py-4 px-6 text-gray-400">{member.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No members found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
