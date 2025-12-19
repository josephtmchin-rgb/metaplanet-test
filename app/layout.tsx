import './globals.css'

export const metadata = {
  title: 'Market Trading Hours',
  description: 'Global market trading hours dashboard'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
