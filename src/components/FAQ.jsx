import React, { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "Fozilov_blok platformasi bepulmi?",
      answer: "Ha, ro'yxatdan o'tish va oddiy e'lon joylashtirish mutlaqo bepul. Premium xizmatlar uchun alohida tarif rejalar mavjud."
    },
    {
      question: "E'lon joylashtirish qancha vaqt oladi?",
      answer: "E'lon joylashtirish juda oson va faqat 2-3 daqiqa vaqt oladi. Rasm yuklang, ma'lumot kiriting va tayyor!"
    },
    {
      question: "Xavfsizlik kafolati bormi?",
      answer: "Ha, biz barcha foydalanuvchilarni tekshiramiz va xavfsiz savdo-sotiq uchun qo'llab-quvvatlash xizmatini taqdim etamiz."
    },
    {
      question: "Qanday to'lov usullari mavjud?",
      answer: "Naqd pul, bank o'tkazmasi, Click, Payme va boshqa mashhur to'lov tizimlari orqali to'lash mumkin."
    },
    {
      question: "E'lonimni qancha vaqt ko'rsatiladi?",
      answer: "Bepul e'lonlar 30 kun davomida faol bo'ladi. Premium e'lonlar esa 60 kungacha ko'rsatiladi."
    },
    {
      question: "Noto'g'ri e'lonlar haqida qanday xabar beraman?",
      answer: "Har bir e'londa 'Shikoyat qilish' tugmasi bor. Biz barcha shikoyatlarni 24 soat ichida ko'rib chiqamiz."
    },
    {
      question: "Bir nechta e'lon joylashtira olamanmi?",
      answer: "Ha, siz istalgancha e'lon joylashtira olasiz. Cheklov yo'q!"
    },
    {
      question: "Qo'llab-quvvatlash xizmati qanday ishlaydi?",
      answer: "Biz 24/7 qo'llab-quvvatlash xizmatini taqdim etamiz. Telefon, email yoki chat orqali bog'lanishingiz mumkin."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white dark:from-gray-800 dark:to-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <HelpCircle className="text-blue-600 dark:text-blue-400" size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Ko'p So'raladigan Savollar
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Sizning savollaringizga javoblar
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 border-gray-200 dark:border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="text-base font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="text-blue-600 dark:text-blue-400 flex-shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-blue-600 dark:text-blue-400 flex-shrink-0" size={20} />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-4 pt-2 bg-blue-50 dark:bg-gray-700 border-t-2 border-blue-100 dark:border-gray-600">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border-2 border-blue-200 dark:border-blue-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Boshqa Savollaringiz Bormi?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Biz sizga yordam berishga tayyormiz. Biz bilan bog'laning!
            </p>
            <a 
              href="#contact"
              className="inline-block bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all transform hover:scale-105"
            >
              Bog'lanish
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
