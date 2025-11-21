import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Container from '@/components/layout/Container'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'UI Components Library',
  description: 'Reusable UI components built with React and Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}