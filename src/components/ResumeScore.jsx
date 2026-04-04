import { CheckCircle, XCircle, AlertCircle } from 'lucide-react'

function ScoreRing({ score }) {
  const color = score >= 75 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-red-500'
  const bg = score >= 75 ? 'bg-green-50' : score >= 50 ? 'bg-yellow-50' : 'bg-red-50'

  return (
    <div className={`flex flex-col items-center justify-center rounded-full w-28 h-28 ${bg} border-4 ${color.replace('text', 'border')}`}>
      <span className={`text-3xl font-bold ${color}`}>{score}%</span>
      <span className="text-xs text-gray-500">Match</span>
    </div>
  )
}

export default function ResumeScore({ result }) {
  if (!result) return null

  const { score, matched, missing, suggestions } = result

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-5">
      <div className="flex items-center gap-6">
        <ScoreRing score={score} />
        <div>
          <h3 className="text-lg font-bold text-gray-800">Resume Match Score</h3>
          <p className="text-sm text-gray-500">
            {score >= 75 ? 'Strong match — great fit for this role.' : score >= 50 ? 'Moderate match — some gaps to address.' : 'Low match — significant skills missing.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-1"><CheckCircle size={15} /> Matched Skills</p>
          <ul className="space-y-1">
            {matched.map((s) => (
              <li key={s} className="text-sm bg-green-50 text-green-800 rounded px-3 py-1">{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-red-700 mb-2 flex items-center gap-1"><XCircle size={15} /> Missing Skills</p>
          <ul className="space-y-1">
            {missing.map((s) => (
              <li key={s} className="text-sm bg-red-50 text-red-800 rounded px-3 py-1">{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {suggestions?.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-yellow-700 mb-2 flex items-center gap-1"><AlertCircle size={15} /> Suggestions</p>
          <ul className="list-disc list-inside space-y-1">
            {suggestions.map((s, i) => (
              <li key={i} className="text-sm text-gray-600">{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
