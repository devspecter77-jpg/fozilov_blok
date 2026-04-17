import React from 'react'
import { Megaphone, ShoppingBag, Users, Zap, Briefcase, Smartphone } from 'lucide-react'

function About() {
  const features = [
    {
      icon: Megaphone,
      title: 'Bepul E\'lon',
      description: 'Mahsulotlaringizni bepul va oson tarzda e\'lon qiling'
    },
    {
      icon: ShoppingBag,
      title: 'Xavfsiz Savdo',
      description: 'Ishonchli va xavfsiz savdo-sotiq platformasi'
    },
    {
      icon: Users,
      title: 'Keng Auditoriya',
      description: 'Minglab faol foydalanuvchilar bilan bog\'laning'
    },
    {
      icon: Zap,
      title: 'Tez va Qulay',
      description: 'Bir necha daqiqada e\'loningizni joylashtiring'
    },
    {
      icon: Briefcase,
      title: 'Har Qanday Mahsulot',
      description: 'Ko\'chmas mulk, transport, elektronika va boshqalar'
    },
    {
      icon: Smartphone,
      title: 'Mobil Qulay',
      description: 'Istalgan qurilmadan foydalaning'
    }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Fozilov_blok Haqida
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Fozilov_blok - bu zamonaviy reklama va savdo platformasi. 
              Biz sizga mahsulotlaringizni tez va oson sotish imkoniyatini taqdim etamiz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div 
                  key={index}
                  className="bg-blue-50 dark:bg-gray-800 p-8 rounded-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-green-500 dark:border-green-400 hover:border-blue-500 dark:hover:border-blue-400 shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                >
                  <div className="text-blue-600 dark:text-blue-400 mb-4">
                    <IconComponent size={48} strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-black dark:from-black dark:via-blue-950 dark:to-black rounded-2xl p-12 text-white text-center shadow-2xl border border-blue-800 dark:border-blue-900">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Nima Uchun Fozilov_blok?
            </h3>
            <p className="text-xl text-gray-300 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Biz 15 yoshdan 70 yoshgacha bo'lgan barcha yoshdagi foydalanuvchilar uchun 
              qulay va sodda interfeys yaratdik. Har kim osongina o'z mahsulotini 
              e'lon qilishi va sotib olishi mumkin.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div className="bg-blue-600 dark:bg-blue-700 bg-opacity-20 px-6 py-4 rounded-lg border border-blue-700 dark:border-blue-800">
                <div className="text-4xl font-bold text-blue-400 dark:text-blue-300">1000+</div>
                <div className="text-gray-300 dark:text-gray-400">Faol E'lonlar</div>
              </div>
              <div className="bg-blue-600 dark:bg-blue-700 bg-opacity-20 px-6 py-4 rounded-lg border border-blue-700 dark:border-blue-800">
                <div className="text-4xl font-bold text-blue-400 dark:text-blue-300">5000+</div>
                <div className="text-gray-300 dark:text-gray-400">Foydalanuvchilar</div>
              </div>
              <div className="bg-blue-600 dark:bg-blue-700 bg-opacity-20 px-6 py-4 rounded-lg border border-blue-700 dark:border-blue-800">
                <div className="text-4xl font-bold text-blue-400 dark:text-blue-300">24/7</div>
                <div className="text-gray-300 dark:text-gray-400">Qo'llab-quvvatlash</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
