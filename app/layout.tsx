import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sleepy Tips 🌙',
  description: 'Gentle tips to help your 5-year-old drift off to dreamland',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950">
        {children}
      </body>
    </html>
  )
}
