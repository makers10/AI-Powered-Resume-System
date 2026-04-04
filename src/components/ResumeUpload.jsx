import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, FileCheck, X } from 'lucide-react'

export default function ResumeUpload({ onFileAccepted }) {
  const [file, setFile] = useState(null)

  const onDrop = useCallback((accepted) => {
    const f = accepted[0]
    setFile(f)
    onFileAccepted?.(f)
  }, [onFileAccepted])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'application/msword': ['.doc', '.docx'] },
    maxFiles: 1,
  })

  const remove = (e) => {
    e.stopPropagation()
    setFile(null)
    onFileAccepted?.(null)
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400 bg-white'
      }`}
    >
      <input {...getInputProps()} />
      {file ? (
        <div className="flex items-center justify-center gap-3 text-green-600">
          <FileCheck size={28} />
          <span className="font-medium">{file.name}</span>
          <button onClick={remove} className="text-gray-400 hover:text-red-500 ml-2">
            <X size={18} />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2 text-gray-500">
          <UploadCloud size={36} className="text-blue-400" />
          <p className="font-medium">Drop your resume here or click to browse</p>
          <p className="text-xs text-gray-400">Supports PDF, DOC, DOCX</p>
        </div>
      )}
    </div>
  )
}
