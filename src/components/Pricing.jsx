import React, { useState } from 'react'
import { Check, Zap, Crown, Rocket, X } from 'lucide-react'

function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      name: "Bepul",
      icon: Zap,
      price: "0",
      period: "Abadiy",
      description: "Boshlang'ich foydalanuvchilar uchun",
      features: [
        "5 ta e'lon",
        "30 kun faol",
        "Asosiy statistika"
      ],
      fullFeatures: [
        "5 ta e'lon joylashtirish",
        "30 kun faol muddati",
        "Oddiy qo'llab-quvvatlash",
        "Asosiy statistika",
        "Rasm yuklash (3 tagacha)",
        "Standart ko'rinish",
        "Email xabarnomalar",
        "Mobil ilova kirish"
      ],
      popular: false,
      buttonText: "Boshlash",
      buttonColor: "bg-gray-600 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-800"
    },
    {
      name: "Premium",
      icon: Crown,
      price: "49,000",
      period: "Oyiga",
      description: "Faol sotuvchilar uchun",
      features: [
        "Cheksiz e'lonlar",
        "60 kun faol",
        "Birinchi o'rinda"
      ],
      fullFeatures: [
        "Cheksiz e'lonlar",
        "60 kun faol muddati",
        "Birinchi o'rinda ko'rsatish",
        "24/7 qo'llab-quvvatlash",
        "Rasm yuklash (10 tagacha)",
        "Batafsil statistika",
        "Premium belgisi",
        "Maxsus dizayn",
        "Ijtimoiy tarmoqlarda ulashish",
        "Email va SMS xabarnomalar",
        "Prioritet qo'llab-quvvatlash",
        "Reklama kampaniyalari"
      ],
      popular: true,
      buttonText: "Premium Olish",
      buttonColor: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-500 dark:to-blue-600"
    },
    {
      name: "Biznes",
      icon: Rocket,
      price: "99,000",
      period: "Oyiga",
      description: "Katta bizneslar uchun",
      features: [
        "Cheksiz e'lonlar",
        "90 kun faol",
        "TOP pozitsiya"
      ],
      fullFeatures: [
        "Cheksiz e'lonlar",
        "90 kun faol muddati",
        "TOP pozitsiyada ko'rsatish",
        "Shaxsiy menejer",
        "Cheksiz rasm yuklash",
        "Kengaytirilgan statistika",
        "Biznes belgisi",
        "Reklama kampaniyalari",
        "API kirish",
        "Maxsus integratsiya",
        "Brending imkoniyatlari",
        "Analitika hisobotlari",
        "SEO optimizatsiya",
        "Maxsus domen",
        "Prioritet texnik yordam"
      ],
      popular: false,
      buttonText: "Biznes Rejasi",
      buttonColor: "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 dark:from-purple-500 dark:to-purple-600"
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Tarif Rejalar
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              O'zingizga mos rejani tanlang va muvaffaqiyatli savdo qiling
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const IconComponent = plan.icon
              return (
                <div 
                  key={index}
                  className={`relative bg-gradient-to-br ${
                    plan.popular 
                      ? 'from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-4 border-blue-500 dark:border-blue-400 transform scale-105' 
                      : 'from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 border-2 border-gray-200 dark:border-gray-600'
                  } rounded-2xl p-4 shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300 flex flex-col h-[420px]`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                        ⭐ Eng Mashhur
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-3">
                    <div className={`inline-flex items-center justify-center w-12 h-12 ${
                      plan.popular 
                        ? 'bg-blue-600 dark:bg-blue-500' 
                        : 'bg-gray-600 dark:bg-gray-700'
                    } rounded-full mb-2`}>
                      <IconComponent className="text-white" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2 h-8 flex items-center justify-center text-xs">
                      {plan.description}
                    </p>
                    <div className="mb-1">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">
                        {plan.price}
                      </span>
                      {plan.price !== "0" && (
                        <span className="text-gray-600 dark:text-gray-400 ml-1 text-xs">so'm</span>
                      )}
                    </div>
                    <p className="text-gray-500 dark:text-gray-500 h-4 text-xs">{plan.period}</p>
                  </div>

                  <ul className="space-y-1.5 mb-4 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="text-green-500 dark:text-green-400 mr-2 flex-shrink-0 mt-0.5" size={14} />
                        <span className="text-gray-700 dark:text-gray-300 text-xs">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 mt-auto">
                    <button
                      onClick={() => setSelectedPlan(plan)}
                      className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-center py-2 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all text-xs"
                    >
                      Batafsil
                    </button>
                    <a
                      href="/register"
                      className={`block w-full ${plan.buttonColor} text-white text-center py-2.5 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg text-xs`}
                    >
                      {plan.buttonText}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Modal */}
          {selectedPlan && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
                <button
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X size={24} />
                </button>

                <div className="text-center mb-6">
                  {(() => {
                    const IconComponent = selectedPlan.icon
                    return (
                      <div className={`inline-flex items-center justify-center w-16 h-16 ${
                        selectedPlan.popular 
                          ? 'bg-blue-600 dark:bg-blue-500' 
                          : 'bg-gray-600 dark:bg-gray-700'
                      } rounded-full mb-4`}>
                        <IconComponent className="text-white" size={32} />
                      </div>
                    )
                  })()}
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {selectedPlan.name}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {selectedPlan.description}
                  </p>
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-gray-900 dark:text-white">
                      {selectedPlan.price}
                    </span>
                    {selectedPlan.price !== "0" && (
                      <span className="text-gray-600 dark:text-gray-400 ml-2">so'm</span>
                    )}
                  </div>
                  <p className="text-gray-500 dark:text-gray-500">{selectedPlan.period}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Barcha Imkoniyatlar:
                  </h3>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {selectedPlan.fullFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="text-green-500 dark:text-green-400 mr-2 flex-shrink-0 mt-1" size={18} />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="/register"
                  className={`block w-full ${selectedPlan.buttonColor} text-white text-center py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg`}
                >
                  {selectedPlan.buttonText}
                </a>
              </div>
            </div>
          )}

          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Barcha rejalar 30 kunlik pul qaytarish kafolatiga ega 💰
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
