import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart } from 'lucide-react'

const menuItems = [
  // Классика
  { id: 1, name: 'Классическая Шаурма с Курицей', description: 'Нежная курица в маринаде с чесночным соусом, солёными огурцами и свежими овощами в тёплом лаваше.', price: 120, category: 'classic', emoji: '🌯' },
  { id: 2, name: 'Шаурма из Говядины', description: 'Специальная говядина на вертеле, подаётся с хумусом и рисом.', price: 150, category: 'classic', emoji: '🥩' },
  { id: 3, name: 'Шаурма из Баранины', description: 'Премиальная баранина с тахини соусом, томатами, луком и цацики.', price: 170, category: 'classic', emoji: '🐑' },

  // Острое
  { id: 4, name: 'Дьявольская Шаурма', description: 'Острая курица перипери с халапеньо, соусом хабанеро и огненным коулслоу.', price: 135, category: 'spicy', emoji: '🌶️' },
  { id: 5, name: 'Инферно Боул', description: 'Двойная говядина с соусом из призрачного перца, обжаренными перцами и острым рисом.', price: 180, category: 'spicy', emoji: '🔥' },
  { id: 6, name: 'Шаурма с Крылышками', description: 'Хрустящие крылья баффало в шаурме с голубым сыром.', price: 155, category: 'spicy', emoji: '🍗' },

  // Вегетарианская
  { id: 7, name: 'Шаурма с Фалафелем', description: 'Хрустящий домашний фалафель с хумусом, таббуле и лимонно-тахиновым соусом.', price: 105, category: 'veggie', emoji: '🧆' },
  { id: 8, name: 'Овощной Боул', description: 'Обжаренный халуми, запечённые овощи, киноа и фирменная травяная заправка.', price: 145, category: 'veggie', emoji: '🥗' },
  { id: 9, name: 'Средиземноморская Шаурма', description: 'Фета, вяленые томаты, оливки и обжаренный баклажан в лаваше.', price: 125, category: 'veggie', emoji: '🫒' },

  // Особое
  { id: 10, name: 'Комбо «Огненный Король»', description: 'Двойная шаурма, чесночный фри, хумус и премиальный напиток. Наш фирменный сет.', price: 250, category: 'special', emoji: '👑' },
  { id: 11, name: 'Дегустационный Сет', description: 'Мини-версии всех видов шаурмы с пятью секретными соусами и гарнирами.', price: 290, category: 'special', emoji: '✨' },
  { id: 12, name: 'Семейный Набор', description: '4 шаурмы, 2 больших порции фри, хумус-плато и 4 напитка на всю семью.', price: 560, category: 'special', emoji: '🎉' },
]

const categoryConfig = {
  classic: { label: 'Классика', color: 'from-orange-400 to-amber-500' },
  spicy: { label: 'Острое 🔥', color: 'from-red-500 to-orange-600' },
  veggie: { label: 'Вегетарианская', color: 'from-green-400 to-emerald-600' },
  special: { label: "Шеф рекомендует", color: 'from-purple-500 to-pink-600' },
}

export default function MenuCard() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems = activeCategory === 'all' ? menuItems : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-800/50 via-transparent to-charcoal-800/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="section-title">Наше Меню</h2>
          <p className="section-subtitle">Откройте для себя нашу тщательно подобранную коллекцию шаурмы — от классических рецептов до дерзких новинок.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-wrap justify-center gap-3 mb-12">
          {[{ key: 'all', label: 'Все блюда' }, ...Object.entries(categoryConfig).map(([key]) => ({ key, label: categoryConfig[key].label }))].map((cat) => (
            <button key={cat.key} onClick={() => setActiveCategory(cat.key)} className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${activeCategory === cat.key ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 scale-105' : 'bg-charcoal-700 text-gray-400 hover:text-white hover:bg-charcoal-600'}`}>
              {cat.label}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="card-base group overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${categoryConfig[item.category].color}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{item.emoji}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${categoryConfig[item.category].color} text-white`}>
                    {categoryConfig[item.category].label}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">{item.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{item.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">{item.price} ₴</span>
                  <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-orange-500/30 transition-all">
                    <ShoppingCart className="w-4 h-4" />
                    В корзину
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-gray-500">В этой категории пока нет блюд.</div>
        )}
      </div>
    </section>
  )
}
