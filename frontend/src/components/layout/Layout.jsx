import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-dark-950 text-gray-100 flex flex-col relative selection:bg-accent-blue/30 selection:text-white">
      {/* Background ambient lighting with subtle radial gradients */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[650px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(59,130,246,0.12),rgba(5,5,26,0))]" />
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-48 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />
      </div>

      {/* Fixed top navigation */}
      <Navbar />

      {/* Main content area with top padding for fixed navbar */}
      <main className="flex-1 min-h-screen pt-16 flex flex-col relative bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.08),rgba(5,5,26,0))]">
        <div className="w-full flex-1 flex flex-col">
          {children}
        </div>
      </main>

      {/* Bottom footer */}
      <Footer />
    </div>
  )
}
