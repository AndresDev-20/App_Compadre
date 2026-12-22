import { Kalam, Mulish, Oleo_Script_Swash_Caps } from 'next/font/google'
import './globals.css'

const titulo = Oleo_Script_Swash_Caps({ weight: ['400', '700'], subsets: ['latin'], variable: '--f-titulo' })
const texto = Mulish({ subsets: ['latin'], variable: '--f-texto' })
const mano = Kalam({ weight: ['400', '700'], subsets: ['latin'], variable: '--f-mano' })

export const metadata = {
  title: 'Para ti, vida mía',
  description: 'Un pedacito de luna para ti.',
  robots: { index: false, follow: false }, // privada: que no salga en Google
}
export const viewport = { themeColor: '#160c42' }

export default function Layout({ children }) {
  return (
    <html lang="es" className={`${titulo.variable} ${texto.variable} ${mano.variable}`}>
      <body>{children}</body>
    </html>
  )
}
