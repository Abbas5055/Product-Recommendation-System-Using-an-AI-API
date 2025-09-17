import './globals.css'

export const metadata = {
  title: 'Mini Product Shop',
  description: 'Minimalist product comparison with currency conversion'
}

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <body>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  )
}
