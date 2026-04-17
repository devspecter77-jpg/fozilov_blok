import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import emailjs from '@emailjs/browser'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const sendToTelegram = async (data) => {
    const BOT_TOKEN = '8658188894:AAFEiA0vWt_zU2gra7WcoWo_b4r1DiHeoEM'
    const CHAT_ID = '5834939103'
    
    const message = `🆕 Yangi Xabar - Fozilov_blok

👤 Ism: ${data.name}
📞 Telefon: ${data.phone}
📧 Email: ${data.email}
💬 Xabar: ${data.message}`

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message
        })
      })
      return await response.json()
    } catch (error) {
      console.error('Telegram xatosi:', error)
      return null
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Telegram botga yuborish
      const result = await sendToTelegram(formData)
      
      if (result && result.ok) {
        alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.')
        setFormData({ name: '', phone: '', email: '', message: '' })
      } else {
        // Agar Telegram ishlamasa, ma'lumotlarni localStorage ga saqlash
        const savedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
        savedMessages.push({
          ...formData,
          date: new Date().toISOString()
        })
        localStorage.setItem('contactMessages', JSON.stringify(savedMessages))
        
        alert('Xabaringiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.')
        setFormData({ name: '', phone: '', email: '', message: '' })
      }
    } catch (error) {
      console.error('Xatolik:', error)
      alert('Xatolik yuz berdi. Iltimos, to\'g\'ridan-to\'g\'ri telefon orqali bog\'laning: +998 91 405 84 81')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-black dark:from-black dark:via-blue-950 dark:to-black transition-colors">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Biz Bilan Bog'laning
            </h2>
            <p className="text-xl text-gray-300 dark:text-gray-400">
              Savollaringiz bormi? Biz sizga yordam berishga tayyormiz!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-20 backdrop-blur-sm p-8 rounded-xl border border-blue-700 dark:border-blue-800">
                <div>
                  <label className="block text-white mb-2 text-lg font-semibold">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 bg-opacity-90 dark:bg-opacity-50 border-2 border-blue-500 dark:border-blue-600 rounded-lg focus:border-blue-400 focus:outline-none text-lg text-gray-900 dark:text-white"
                    placeholder="Ismingizni kiriting"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-lg font-semibold">
                    Telefon Raqam
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 bg-opacity-90 dark:bg-opacity-50 border-2 border-blue-500 dark:border-blue-600 rounded-lg focus:border-blue-400 focus:outline-none text-lg text-gray-900 dark:text-white"
                    placeholder="+998 90 123 45 67"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-lg font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 bg-opacity-90 dark:bg-opacity-50 border-2 border-blue-500 dark:border-blue-600 rounded-lg focus:border-blue-400 focus:outline-none text-lg text-gray-900 dark:text-white"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-lg font-semibold">
                    Xabar
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 bg-opacity-90 dark:bg-opacity-50 border-2 border-blue-500 dark:border-blue-600 rounded-lg focus:border-blue-400 focus:outline-none text-lg resize-none text-gray-900 dark:text-white"
                    placeholder="Xabaringizni yozing..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 dark:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Yuborilmoqda...' : 'Xabar Yuborish'}
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-20 backdrop-blur-sm p-8 rounded-xl border border-blue-700 dark:border-blue-800 h-[140px] flex items-center">
                <div className="flex items-center space-x-4 w-full">
                  <div className="text-blue-400 dark:text-blue-300 flex-shrink-0">
                    <MapPin size={40} strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Manzil</h3>
                    <p className="text-gray-300 dark:text-gray-400 text-lg">
                      Buxoro viloyati, Gijduvon tumani
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-20 backdrop-blur-sm p-8 rounded-xl border border-blue-700 dark:border-blue-800 h-[140px] flex items-center">
                <div className="flex items-center space-x-4 w-full">
                  <div className="text-blue-400 dark:text-blue-300 flex-shrink-0">
                    <Phone size={40} strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Telefon</h3>
                    <p className="text-gray-300 dark:text-gray-400 text-lg">+998 91 405 84 81</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 bg-opacity-10 dark:bg-opacity-20 backdrop-blur-sm p-8 rounded-xl border border-blue-700 dark:border-blue-800 h-[140px] flex items-center">
                <div className="flex items-center space-x-4 w-full">
                  <div className="text-blue-400 dark:text-blue-300 flex-shrink-0">
                    <Mail size={40} strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Email</h3>
                    <p className="text-gray-300 dark:text-gray-400 text-lg">RootDev@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-600 dark:bg-blue-700 bg-opacity-30 dark:bg-opacity-40 backdrop-blur-sm p-8 rounded-xl border border-blue-500 dark:border-blue-600 h-[140px] flex items-center">
                <div className="flex items-center space-x-4 w-full">
                  <div className="text-blue-300 dark:text-blue-200 flex-shrink-0">
                    <Clock size={40} strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Ish Vaqti</h3>
                    <p className="text-gray-200 dark:text-gray-300 text-lg">24/7 - Doimo Xizmatda</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
