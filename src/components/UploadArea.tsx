
'use client'
import { useState } from 'react'

export default function UploadArea() {
  const [file, setFile] = useState<File | null>(null)
  const [message, setMessage] = useState('')

  const handleUpload = async () => {
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch('/api/processar', {
      method: 'POST',
      body: formData,
    })

    const data = await res.json()
    setMessage(data.message)
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      <button onClick={handleUpload} className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-xl">
        Processar
      </button>
      {message && <p className="mt-4">{message}</p>}
    </div>
  )
}
