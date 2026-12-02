import './globals.css'

export const metadata = {
  title: 'EHMS — Eloquence Hosting Management System',
  description: 'Sistem de administrare pentru activitățile comerciale și operaționale ale unei companii de hosting.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ro">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  )
}
