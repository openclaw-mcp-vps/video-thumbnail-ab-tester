import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ThumbnailTest – A/B Test YouTube Thumbnails Automatically',
  description: 'Automatically rotate YouTube thumbnails, track CTR, and pick winners based on real performance data. Built for YouTube creators with 10k+ subscribers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="90db0771-21fd-4f6f-9e1c-01f3f2e122e6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
