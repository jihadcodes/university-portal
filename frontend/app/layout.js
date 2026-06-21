import { Geist, Inter } from "next/font/google"
import "@/styles/globals.css"
import { Toaster } from "sonner"
import NextTopLoader from "nextjs-toploader"

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
})

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const metadata = {
  title: {
    default: "University Portal",
    template: "%s | University Portal",
  },
  description: "Official University Website",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} antialiased h-full`}>
      <body className="min-h-screen flex flex-col">
        <NextTopLoader color="#6b1a1a" showSpinner={false} />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  )
}