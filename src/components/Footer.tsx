'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <span className="text-slate-950 font-bold text-sm">S</span>
            </div>
            <span className="text-sm text-slate-400">
              Spajic Digital Solutions
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8 text-sm">
            <a href="#services" className="text-slate-400 hover:text-gold-400 transition-colors">
              Services
            </a>
            <a href="#about" className="text-slate-400 hover:text-gold-400 transition-colors">
              About
            </a>
            <a href="#contact" className="text-slate-400 hover:text-gold-400 transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-slate-500">
            © {currentYear} Spajic Digital Solutions
          </p>
        </div>
      </div>
    </footer>
  )
}

