import './globals.css'

export const metadata = {
  title: 'Focus Maze - Mental Wellness Toolkit',
  description: 'A mental wellness toolkit with focus training maze, breathing exercises, and calming content.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}