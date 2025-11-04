import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Yantrik - Engineering Excellence | Design & Development Solutions',
  description: 'Transform your ideas into reality with our comprehensive engineering services. Product design, development, and manufacturing solutions.',
  keywords: 'engineering services, product design, development, manufacturing, CAD, prototyping',
  openGraph: {
    title: 'Yantrik - Engineering Excellence',
    description: 'Transform your ideas into reality with our comprehensive engineering services.',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}