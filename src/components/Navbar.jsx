import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, User, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  const scrollToSection = (e, targetId) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsOpen(false)
  }

  return (
    <nav className="bg-gray-900 dark:bg-black text-white fixed w-full top-0 z-50 shadow-lg transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-400">
              Fozilov_blok
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-blue-400 transition-colors">
              Bosh Sahifa
            </Link>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, '#about')}
              className="hover:text-blue-400 transition-colors cursor-pointer"
            >
              Biz Haqimizda
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, '#contact')}
              className="hover:text-blue-400 transition-colors cursor-pointer"
            >
              Bog'lanish
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-900 transition-colors"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link
              to="/login"
              className="hover:text-blue-400 transition-colors flex items-center gap-2"
            >
              <User size={20} />
              Kirish
            </Link>
            <Link
              to="/register"
              className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition-all"
            >
              Ro'yxatdan O'tish
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/"
                onClick={() => setIsOpen(false)}
                className="hover:text-blue-400 transition-colors"
              >
                Bosh Sahifa
              </Link>
              <a 
                href="#about" 
                onClick={(e) => scrollToSection(e, '#about')}
                className="hover:text-blue-400 transition-colors cursor-pointer"
              >
                Biz Haqimizda
              </a>
              <a 
                href="#contact" 
                onClick={(e) => scrollToSection(e, '#contact')}
                className="hover:text-blue-400 transition-colors cursor-pointer"
              >
                Bog'lanish
              </a>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-left hover:text-blue-400 transition-colors flex items-center gap-2"
              >
                <User size={20} />
                Kirish
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition-all text-center"
              >
                Ro'yxatdan O'tish
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
