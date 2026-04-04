import { User, Mail, Star } from 'lucide-react'

export default function CandidateCard({ candidate, onView }) {
  const { name, email, score, role, matched } = candidate

  const badgeColor =
    score >= 75 ? 'bg-green-100 text-green-700' :
    score >= 50 ? 'bg-yellow-100 text-yellow-700' :
    'bg-red-100 text-red-700'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
          <User size={20} />
        </div>
        <div>
          <p className="font-semibold text-gray-800">{name}</p>
          <p className="text-xs text-gray-500 flex items-center gap-1"><Mail size={12} />{email}</p>
          <p className="text-xs text-gray-400 mt-0.5">Applied for: {role}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-sm font-bold px-3 py-1 rounded-full ${badgeColor}`}>
          {score}% match
        </span>
        <button
          onClick={() => onView(candidate)}
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          View
        </button>
      </div>
    </div>
  )
}
