import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Check, ChefHat, Sparkles } from 'lucide-react'

const basePrice = 120
const toppingOptions = [
  { name: 'Халапеньо', price: 15, emoji: '🌶️' },
  { name: 'Доп. Сыр', price: 25, emoji: '🧀' },
  { name: 'Чесночный Соус', price: 10, emoji: '🧄' },
  { name: 'Хумус', price: 20, emoji: '🫘' },
  { name: 'Фета', price: 30, emoji: '🥛' },
  { name: 'Обжаренный Лук', price: 10, emoji: '🧅' },
  { name: 'Острый Соус', price: 8, emoji: '🔥' },
  { name: 'Авокадо', price: 35, emoji: '🥑' },
]

const sauceOptions = [
  { name: 'Чесночный Туум', emoji: '🧄' },
  { name: 'Харисса', emoji: '🌶️' },
  { name: 'Тахини', emoji: '🫘' },
  { name: 'Острый Соус', emoji: '🔥' },
]

export default function OrderCustomizer() {
  const [selectedToppings, setSelectedToppings] = useState([])
  const [selectedSauce, setSelectedSauce] = useState(null)
  const [breadType, setBreadType] = useState('pita')

  const toggleTopping = (name) => {
    setSelectedToppings(prev => prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name])
  }

  const totalPrice = basePrice + selectedToppings.reduce((sum, topping) => {
    const item = toppingOptions.find(t => t.name === topping)
    return sum + (item?.price || 0)
  }, 0)

  return (
    <section id="customize" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-800/50 via-transparent to-charcoal-800/50" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-300">Собери Свою</span>
          </div>
          <h2 className="section-title">Конструктор Шаурмы</h2>
          <p className="section-subtitle">Создайте идеальную шаурму с нуля. Выберите начинки, соус и сделайте её своей.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card-base p-6 md:p-8">
          {/* Выбор основы */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-orange-400" />
              Выберите Основу
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[{ key: 'pita', label: 'Классический Лаваш', emoji: '🫓' }, { key: 'wrap', label: 'Шаурма Ролл', emoji: '🥙' }, { key: 'bowl', label: 'Боул Шаурма', emoji: '🥗' }].map((option) => (
                <motion.button key={option.key} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setBreadType(option.key)} className={`p-4 rounded-xl border-2 transition-all duration-300 text-center ${breadType === option.key ? 'border-orange-500 bg-orange-500/10' : 'border-charcoal-600 hover:border-gray-500'}`}>
                  <span className="text-2xl block mb-2">{option.emoji}</span>
                  <span className={`font-semibold text-sm ${breadType === option.key ? 'text-orange-400' : 'text-gray-400'}`}>{option.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Начинки */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-orange-400" />
              Добавьте Начинку
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {toppingOptions.map((topping) => (
                <motion.button key={topping.name} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => toggleTopping(topping.name)} className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 ${selectedToppings.includes(topping.name) ? 'border-orange-500 bg-orange-500/10' : 'border-charcoal-600 hover:border-gray-500'}`}>
                  <span className="text-xl">{topping.emoji}</span>
                  <div className="flex-1 text-left">
                    <span className={`font-semibold text-sm block ${selectedToppings.includes(topping.name) ? 'text-orange-400' : 'text-gray-300'}`}>{topping.name}</span>
                    <span className="text-xs text-gray-500">+{topping.price} ₴</span>
                  </div>
                  {selectedToppings.includes(topping.name) && <Check className="w-4 h-4 text-orange-400" />}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Соусы */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-400" />
              Выберите Соус
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {sauceOptions.map((sauce) => (
                <motion.button key={sauce.name} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setSelectedSauce(sauce.name)} className={`p-4 rounded-xl border-2 transition-all duration-300 text-center ${selectedSauce === sauce.name ? 'border-orange-500 bg-orange-500/10' : 'border-charcoal-600 hover:border-gray-500'}`}>
                  <span className="text-2xl block mb-2">{sauce.emoji}</span>
                  <span className={`font-semibold text-sm ${selectedSauce === sauce.name ? 'text-orange-400' : 'text-gray-400'}`}>{sauce.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Итого */}
          <motion.div className="card-base p-6 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border-orange-500/20">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Ваша Шаурма</h3>
                <p className="text-gray-400 text-sm">
                  {breadType === 'pita' ? 'Классический Лаваш' : breadType === 'wrap' ? 'Шаурма Ролл' : 'Боул Шаурма'}
                  {selectedToppings.length > 0 && ` + ${selectedToppings.join(', ')}`}
                  {selectedSauce && ` • ${selectedSauce}`}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-extrabold bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">{totalPrice} ₴</span>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary !px-6 !py-3 flex items-center gap-2">
                  В Заказ
                  <Plus className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
