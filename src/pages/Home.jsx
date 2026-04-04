import { Link } from 'react-router-dom'
import { Briefcase, User, Zap, ShieldCheck, BarChart2 } from 'lucide-react'

const features = [
  { icon: <Zap size={22} />, title: 'Instant Screening', desc: 'Match resumes to job descriptions in seconds.' },
  { icon: <BarChart2 size={22} />, title: 'Skill Gap Analysis', desc: 'Identify missing skills and get actionable suggestions.' },
  { icon: <ShieldCheck size={22} />, title: 'Unbiased Scoring', desc: 'Objective scoring based purely on skills and experience.' },
]

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
      {/* Hero */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
          Smart Resume Screening <br />
          <span className="text-blue-600">Powered by AI</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Whether you're hiring or job hunting, ResumeIQ helps you make better decisions faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            to="/hr"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            <Briefcase size={18} /> I'm an HR / Recruiter
          </Link>
          <Link
            to="/candidate"
            className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            <User size={18} /> I'm a Candidate
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {features.map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-3">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              {icon}
            </div>
            <h3 className="font-bold text-gray-800">{title}</h3>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div className="text-center space-y-8">
        <h2 className="text-2xl font-bold text-gray-800">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { step: '01', title: 'Upload Resume', desc: 'Upload a PDF or Word resume.' },
            { step: '02', title: 'Add Job Description', desc: 'Paste the JD or list required skills.' },
            { step: '03', title: 'Get Results', desc: 'Receive a match score, gaps, and tips.' },
          ].map(({ step, title, desc }) => (
            <div key={step} className="flex gap-4 items-start">
              <span className="text-3xl font-extrabold text-blue-100">{step}</span>
              <div>
                <p className="font-semibold text-gray-800">{title}</p>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
