import React from 'react'
import { Star, Quote, User, Briefcase, Car, Home } from 'lucide-react'

function Testimonials() {
  const testimonials = [
    {
      name: "Aziz Rahimov",
      role: "Biznes Egasi",
      location: "Toshkent",
      rating: 5,
      text: "Fozilov_blok orqali ko'chmas mulkimni bir hafta ichida sotdim! Juda qulay va tez platforma. Hammaga tavsiya qilaman.",
      icon: Briefcase,
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    {
      name: "Dilnoza Karimova",
      role: "Onlayn Sotuvchi",
      location: "Samarqand",
      rating: 5,
      text: "Men bu yerda kiyim-kechak sotaman. Mijozlar ko'p, xizmat a'lo darajada. Eng yaxshi reklama platformasi!",
      icon: User,
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    {
      name: "Bobur Aliyev",
      role: "Avtomobil Sotuvchisi",
      location: "Buxoro",
      rating: 5,
      text: "3 ta avtomobilimni bu platforma orqali sotdim. Juda ko'p xaridorlar bor va jarayon oson. Rahmat!",
      icon: Car,
      iconColor: "text-green-600 dark:text-green-400"
    },
    {
      name: "Malika Yusupova",
      role: "Uy Bekasi",
      location: "Farg'ona",
      rating: 5,
      text: "Uyimizdagi keraksiz narsalarni sotish uchun ajoyib joy. Bepul va oson. Hamma narsani tez sotdim!",
      icon: Home,
      iconColor: "text-orange-600 dark:text-orange-400"
    }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Mijozlarimiz Fikri
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Minglab foydalanuvchilar Fozilov_blok ga ishonishadi va muvaffaqiyatli savdo qilishadi
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => {
              const IconComponent = testimonial.icon
              return (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-blue-100 dark:border-gray-600 relative"
                >
                  <Quote className="absolute top-4 right-4 text-blue-200 dark:text-blue-900 opacity-50" size={48} />
                  
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center mr-4`}>
                      <IconComponent className={testimonial.iconColor} size={32} strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>

                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                    ))}
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 text-lg italic">
                    "{testimonial.text}"
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Siz Ham Muvaffaqiyatli Bo'ling!
            </h3>
            <p className="text-xl mb-6 text-blue-100">
              5000+ foydalanuvchi bizga ishonadi. Siz ham qo'shiling!
            </p>
            <a 
              href="/register"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Bepul Ro'yxatdan O'tish
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
