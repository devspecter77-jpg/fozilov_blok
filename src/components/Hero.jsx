import React from 'react'

function Hero() {
  const scrollToSection = (e, targetId) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
  return (
    <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white min-h-screen flex items-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop')"
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-black/80 dark:from-black/90 dark:via-blue-950/90 dark:to-black/95"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
            Fozilov_blok
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-300 font-semibold">
            Reklama va Savdo Platformasi
          </p>
          <p className="text-lg md:text-xl mb-12 text-gray-300 max-w-2xl mx-auto">
            Mahsulotlaringizni bepul e'lon qiling va minglab xaridorlar bilan bog'laning. 
            Fozilov_blok - bu sizning ishonchli reklama hamkoringiz!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#about"
              onClick={(e) => scrollToSection(e, '#about')}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg cursor-pointer"
            >
              Batafsil Ma'lumot
            </a>
            <a 
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="bg-gray-900 border-2 border-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 hover:border-blue-600 transition-all transform hover:scale-105 cursor-pointer"
            >
              Bog'lanish
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
