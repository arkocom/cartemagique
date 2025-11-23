// app/complete/page.tsx
'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Import dynamique pour désactiver le SSR
const CanvasEditor = dynamic(() => import('@/components/canvas-editor'), { ssr: false })
const ExportModal = dynamic(() => import('@/components/export-modal'), { ssr: false })
const AudioPlayer = dynamic(() => import('@/components/audio-player'), { ssr: false })
const SurpriseModal = dynamic(() => import('@/components/surprise-modal'), { ssr: false })

export default function CompletePage() {
  const [isClient, setIsClient] = useState(false)
  const [isExportOpen, setIsExportOpen] = useState(false)
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Chargement…</div>
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white relative">
      <CanvasEditor isOpen={true} onClose={() => {}} />
      <AudioPlayer />
      <ExportModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} themeId="" />
      <SurpriseModal isOpen={isSurpriseOpen} onClose={() => setIsSurpriseOpen(false)} />
      
      <div className="fixed bottom-6 left-6 flex flex-col gap-3 z-40">
        <button
          onClick={() => setIsExportOpen(true)}
          className="bg-amber-600 text-white px-4 py-2 rounded-full font-medium"
        >
          📥 Exporter
        </button>
        <button
          onClick={() => setIsSurpriseOpen(true)}
          className="bg-white/10 text-white px-4 py-2 rounded-full font-medium"
        >
          🎁 Surprise
        </button>
      </div>
    </div>
  )
}