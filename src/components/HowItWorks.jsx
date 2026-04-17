import React from 'react'
import { UserPlus, FileText, ShoppingCart, CheckCircle } from 'lucide-react'

function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "Ro'yxatdan O'ting",
      description: "Bir necha soniyada bepul hisob yarating va platformaga qo'shiling",
      step: "01"
    },
    {
      icon: FileText,
      title: "E'lon Joylashtiring",
      description: "Mahsulotingiz haqida ma'lumot va rasmlar qo'shing, narxni belgilang",
      step: "02"
    },
    {
      icon: ShoppingCart,
      title: "Xaridorlar Bilan Bog'laning",
      description: "Minglab xaridorlar sizning e'loningizni ko'radi va bog'lanadi",
      step: "03"
    },
    {
      icon: CheckCircle,
      title: "Muvaffaqiyatli Soting",
      description: "Xavfsiz va tez savdo-sotiq amalga oshiring, pul ishlang",
      step: "04"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Qanday Ishlaydi?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Fozilov_blok da e'lon joylashtirish va sotish juda oson. Faqat 4 ta oddiy qadam!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon
              return (
                <div 
                  key={index}
                  className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-blue-500 dark:hover:border-blue-400"
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                      {step.step}
                    </div>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                      <IconComponent className="text-blue-600 dark:text-blue-400" size={32} strokeWidth={2} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300">
                      {step.description}
                    </p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <div className="w-8 h-0.5 bg-blue-300 dark:bg-blue-700"></div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <a 
              href="/register"
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 shadow-lg"
            >
              Hoziroq Boshlang - Bepul!
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
