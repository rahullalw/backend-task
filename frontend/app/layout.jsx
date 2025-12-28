import './globals.css'

export const metadata = {
  title: 'Backend Task',
  description: 'Monolithic application with Next.js and Express',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

