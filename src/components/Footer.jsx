import { motion } from 'framer-motion'
import { Flame, MapPin, Clock, Phone, Mail, Camera, Bird, Users, Video } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="footer" className="relative pt-24 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Бренд */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-7 h-7 text-orange-500" />
              <span className="text-xl font-extrabold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">ОГНЕННЫЙ ШАУРМА</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">Аутентичная шаурма на огне, приготовленная с любовью и традициями из свежих ингредиентов с 2015 года.</p>

            {/* Соцсети */}
            <div className="flex items-center gap-3">
              {[{ icon: Camera, color: 'hover:text-pink-400', label: 'Instagram' }, { icon: Bird, color: 'hover:text-blue-400', label: 'Twitter' }, { icon: Users, color: 'hover:text-blue-500', label: 'Facebook' }, { icon: Video, color: 'hover:text-red-400', label: 'YouTube' }].map(({ icon: Icon, color, label }) => (
                <a key={label} href="#" className={`w-10 h-10 rounded-xl bg-charcoal-700/50 flex items-center justify-center text-gray-400 ${color} hover:bg-charcoal-600 transition-all duration-300 hover:scale-110`} aria-label={label}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Ссылки */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h4 className="text-white font-bold mb-4">Навигация</h4>
            <ul className="space-y-3">
              {['Наше Меню', 'О Нас', 'Кейтеринг', 'Франшиза', 'Вакансии'].map((link) => (
                <li key={link}><a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition-colors duration-200">{link}</a></li>
              ))}
            </ul>
          </motion.div>

          {/* Контакты */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h4 className="text-white font-bold mb-4">Контакты</h4>
            <ul className="space-y-3">
              {[{ icon: MapPin, text: 'ул. Дерибасовская, 15, Одесса' }, { icon: Phone, text: '+380 (67) 123-45-67' }, { icon: Mail, text: 'hello@ognennyi-shavurma.ua' }].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-gray-400 text-sm">
                  <Icon className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Часы работы */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              Часы Работы
            </h4>
            <ul className="space-y-2 text-sm">
              {[{ day: 'Понедельник - Четверг', hours: '11:00 - 22:00' }, { day: 'Пятница - Суббота', hours: '11:00 - 00:00' }, { day: 'Воскресенье', hours: '12:00 - 21:00' }].map(({ day, hours }) => (
                <li key={day} className="flex justify-between text-gray-400">
                  <span>{day}</span>
                  <span className="text-orange-300/70">{hours}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Карта */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <div className="w-full h-48 md:h-64 rounded-2xl bg-charcoal-700/50 border border-charcoal-600 flex items-center justify-center overflow-hidden relative group cursor-pointer hover:border-orange-500/30 transition-all duration-300">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,69,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,69,0,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            <div className="relative z-10 text-center">
              <MapPin className="w-10 h-10 text-orange-500 mx-auto mb-2 animate-bounce" />
              <p className="text-gray-400 font-semibold">На Нас На Карте</p>
              <p className="text-gray-500 text-sm mt-1">ул. Дерибасовская, 15, Одесса</p>
            </div>
          </div>
        </motion.div>

        {/* Подвал */}
        <div className="border-t border-charcoal-700/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">&copy; 2025 Огненный Шаурма. Все права защищены.</p>
          <div className="flex items-center gap-6">
            {['Политика Конфиденциальности', 'Условия Использования', 'Cookies'].map((link) => (
              <a key={link} href="#" className="text-gray-500 hover:text-orange-400 text-xs transition-colors duration-200">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
