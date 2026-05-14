import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Contractor Invoice Compliance Scanner',
  description: 'Scan contractor invoices for tax compliance issues instantly. Identify missing tax info, classification problems, and regulatory red flags.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="269fa374-a71a-41ed-a82d-8f2485925e88"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
