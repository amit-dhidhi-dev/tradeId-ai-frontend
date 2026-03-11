'use client'
import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import './globals.css'

const queryClient = new QueryClient()

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-tradeiq-base text-tradeiq-text-primary antialiased">
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster position="top-right" richColors theme="dark" />
        </QueryClientProvider>
      </body>
    </html>
  )
}
