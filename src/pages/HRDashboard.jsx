import { useState } from 'react'
import CandidateCard from '../components/CandidateCard'
import ResumeScore from '../components/ResumeScore'
import ResumeUpload from '../components/ResumeUpload'
import JobDescriptionInput from '../components/JobDescriptionInput'
import { MOCK_CANDIDATES, screenResume } from '../utils/mockScreener'
import { Loader2, X, Users, PlusCircle } from 'lucide-react'

export default function HRDashboard() {
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES)
  const [selected, setSelected] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [file, setFile] = useState(null)
  const [jd, setJd] = useState('')
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  const filtered = candidates.filter((c) => {
    if (filter === 'strong') return c.score >= 75
    if (filter === 'moderate') return c.score >= 50 && c.score < 75
    if (filter === 'weak') return c.score < 50
    return true
  })

  const handleAdd = () => {
    if (!file || !jd.trim() || !role.trim()) return
    setLoading(true)
    setTimeout(() => {
      const result = screenResume(file.name, jd)
      const newCandidate = {
        id: Date.now(),
        name: file.name.replace(/\.[^.]+$/, ''),
        email: 'candidate@example.com',
        role,
        ...result,
      }
      setCandidates((prev) => [newCandidate, ...prev])
      setShowAdd(false)
      setFile(null)
      setJd('')
      setRole('')
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Users size={22} /> HR Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Review and screen candidate resumes.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
        >
          <PlusCircle size={16} /> Add Candidate
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'strong', 'moderate', 'weak'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition ${
              filter === f ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {f === 'all' ? `All (${candidates.length})` : f}
          </button>
        ))}
      </div>

      {/* Candidate list */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-8">No candidates in this category.</p>
        )}
        {filtered.map((c) => (
          <CandidateCard key={c.id} candidate={c} onView={setSelected} />
        ))}
      </div>

      {/* Candidate detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4 relative">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
              <X size={20} />
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-800">{selected.name}</h2>
              <p className="text-sm text-gray-500">{selected.email} · {selected.role}</p>
            </div>
            <ResumeScore result={{ score: selected.score, matched: selected.matched, missing: selected.missing, suggestions: [] }} />
          </div>
        </div>
      )}

      {/* Add candidate modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4 relative">
            <button onClick={() => setShowAdd(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700">
              <X size={20} />
            </button>
            <h2 className="text-lg font-bold text-gray-800">Screen New Candidate</h2>
            <div>
              <label className="text-sm font-semibold text-gray-700">Role Applied For</label>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Frontend Developer"
                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <ResumeUpload onFileAccepted={setFile} />
            <JobDescriptionInput value={jd} onChange={setJd} />
            <button
              onClick={handleAdd}
              disabled={loading || !file || !jd.trim() || !role.trim()}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 size={18} className="animate-spin" /> Screening...</> : 'Screen & Add'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
