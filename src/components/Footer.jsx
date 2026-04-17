import React from 'react'
import { Instagram, Send, Youtube } from 'lucide-react'

function Footer() {
  const scrollToSection = (e, targetId) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-3xl font-bold mb-4 text-blue-400 dark:text-blue-300">Fozilov_blok</h3>
              <p className="text-gray-400 dark:text-gray-500 text-lg mb-4">
                O'zbekistonning eng ishonchli reklama va savdo platformasi. 
                Biz sizning biznesingizni rivojlantirishga yordam beramiz.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/rootdev077?igsh=MTJ6Zng4bHE2b3RzeQ==" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-blue-400 dark:hover:text-blue-300 transition-colors">
                  <Instagram size={32} />
                </a>
                <a href="https://t.me/RootDev07" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-blue-400 dark:hover:text-blue-300 transition-colors">
                  <Send size={32} />
                </a>
                <a href="https://www.youtube.com/@RootDev-ci" target="_blank" rel="noopener noreferrer" className="text-gray-400 dark:text-gray-500 hover:text-blue-400 dark:hover:text-blue-300 transition-colors">
                  <Youtube size={32} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Tez Havolalar</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#about" onClick={(e) => scrollToSection(e, '#about')} className="text-gray-400 hover:text-white transition-colors text-lg cursor-pointer">
                    Biz Haqimizda
                  </a>
                </li>
                <li>
                  <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="text-gray-400 hover:text-white transition-colors text-lg cursor-pointer">
                    Bog'lanish
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg">
                    Foydalanish Shartlari
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-lg">
                    Maxfiylik Siyosati
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-4">Xizmatlar</h4>
              <ul className="space-y-2">
                <li className="text-gray-400 text-lg">Bepul E'lon</li>
                <li className="text-gray-400 text-lg">Premium E'lon</li>
                <li className="text-gray-400 text-lg">Biznes Sahifa</li>
                <li className="text-gray-400 text-lg">Reklama Xizmati</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-lg">
              &copy; 2026 Fozilov_blok. RootDev tomonidan himoyalangan.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
