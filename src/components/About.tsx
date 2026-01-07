'use client'

import { motion } from 'framer-motion'

const values = [
  {
    title: 'Clarity',
    description: 'We cut through complexity to deliver straightforward guidance.',
  },
  {
    title: 'Partnership',
    description: 'Your success is our success. We work alongside you, not above you.',
  },
  {
    title: 'Results',
    description: 'Beautiful code means nothing without real-world impact.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold-400 text-sm tracking-widest uppercase mb-4 block">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Technology with Purpose
            </h2>
            <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
              <p>
                Spajic Digital Solutions was founded on a simple belief: technology should 
                serve people, not the other way around. Too often, businesses invest in 
                digital initiatives that create more problems than they solve.
              </p>
              <p>
                We take a different approach. Before writing a single line of code, we 
                invest time understanding your organization, your challenges, and your 
                vision for the future. This foundation allows us to build solutions that 
                genuinely fit your needs.
              </p>
              <p>
                Whether you are a startup looking to establish your digital presence or 
                an established organization seeking to modernize, we bring the same level 
                of care and attention to every engagement.
              </p>
            </div>
          </motion.div>

          {/* Right content - Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl p-6"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <span className="text-slate-950 font-bold text-lg">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {value.title}
                  </h3>
                </div>
                <p className="text-slate-400 pl-14">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

