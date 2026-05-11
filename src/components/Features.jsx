import { motion } from 'framer-motion'
import { Beef, Droplets, Truck } from 'lucide-react'

const features = [
  { icon: Beef, title: 'Свежее Мясо', description: 'Мы используем только лучшие халяльные отрубы от местных фермеров. Каждый кусочек отбирается вручную и маринуется минимум 24 часа в нашей фирменной смеси специй.', color: 'from-orange-500 to-red-600' },
  { icon: Droplets, title: 'Секретные Соусы', description: 'Наши пять домашних соусов — это семейные рецепты, передающиеся из поколения в поколение. От кремового чесночного до острого хариссы — каждый создан с любовью и мастерством.', color: 'from-amber-500 to-yellow-600' },
  { icon: Truck, title: 'Быстрая Доставка', description: 'Горячая и свежая шаурма у вас за 30 минут. Наши курьеры используют термо-сумки, чтобы сохранить идеальную температуру — каждая шаурма arrives как только что приготовленная.', color: 'from-green-500 to-emerald-600' },
]

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-800/50 via-transparent to-charcoal-800/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="section-title">Почему Мы</h2>
          <p className="section-subtitle">Что отличает нашу шаурму от остальных — это не просто еда, это опыт.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.15 }} className="card-base p-8 text-center group hover:-translate-y-2">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                <feature.icon className="w-9 h-9 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
