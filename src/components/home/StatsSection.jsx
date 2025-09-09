'use client'

import { motion } from 'framer-motion'

export function StatsSection() {
  const stats = [
    {
      number: '1000+',
      label: 'Mutlu Öğrenci',
      description: 'Kurslarımızı tamamlayan öğrenci sayısı'
    },
    {
      number: '98%',
      label: 'Memnuniyet Oranı',
      description: 'Öğrencilerimizin memnuniyet oranı'
    },
    {
      number: '50+',
      label: 'Farklı Kurs',
      description: 'Temel seviyeden uzman seviyeye kadar'
    },
    {
      number: '15+',
      label: 'Uzman Eğitmen',
      description: 'Alanında deneyimli pastry şefleri'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-pink-500 to-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Rakamlarla Başarımız
          </h2>
          <p className="text-lg text-pink-100 max-w-2xl mx-auto">
            Binlerce öğrencimizin güvenini kazandık ve pastacılık hayallerini gerçekleştirmelerine yardımcı olduk.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-center text-white"
            >
              <div className="text-4xl sm:text-5xl font-bold mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold mb-2">
                {stat.label}
              </div>
              <div className="text-sm text-pink-100">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}