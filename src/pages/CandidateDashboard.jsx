import { useState } from 'react'
import ResumeUpload from '../components/ResumeUpload'
import JobDescriptionInput from '../components/JobDescriptionInput'
import ResumeScore from '../components/ResumeScore'
import { screenResume } from '../utils/mockScreener'
import { Loader2 } from 'lucide-react'

export default function CandidateDashboard() {
  const [file, setFile] = useState(null)
  const [jd, setJd] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleScreen = () => {
    if (!file) return setError('Please upload your resume.')
    if (!jd.trim()) return setError('Please enter a job description.')
    setError('')
    setLoading(true)
    setTimeout(() => {
      setResult(screenResume(file.name, jd))
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Candidate Portal</h1>
        <p className="text-gray-500 text-sm mt-1">Upload your resume and check how well it matches a job.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Your Resume</p>
          <ResumeUpload onFileAccepted={setFile} />
        </div>
        <JobDescriptionInput value={jd} onChange={setJd} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          onClick={handleScreen}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? <><Loader2 size={18} className="animate-spin" /> Analyzing...</> : 'Screen My Resume'}
        </button>
      </div>

      <ResumeScore result={result} />
    </div>
  )
}
