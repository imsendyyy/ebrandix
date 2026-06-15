"use client";

import { Clock, Zap, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function ComparisonSection() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Still doing this <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">manually?</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            See how Ebrandix transforms your workflow
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Manual Process - Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-red-950/20 backdrop-blur-xl border border-red-500/20 rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/10 rounded-full blur-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  The Old Way
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Clock, text: 'Spend hours in design tools', time: '2-3 hours' },
                  { icon: AlertCircle, text: 'Hire expensive designers', time: '$500+/month' },
                  { icon: Clock, text: 'Manual edits for every post', time: '30-60 min/post' },
                  { icon: AlertCircle, text: 'Inconsistent branding', time: 'Forever' },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-start gap-4 bg-red-500/5 rounded-xl p-4 border border-red-500/10"
                  >
                    <item.icon className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-gray-300 mb-1">{item.text}</p>
                      <p className="text-xs text-red-400 font-semibold">{item.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Automated Process - Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-950/40 to-indigo-950/40 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  The Ebrandix Way
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Sparkles, text: 'AI generates posts instantly', time: 'Under 1 second' },
                  { icon: Zap, text: 'No designer needed', time: 'Free forever' },
                  { icon: Sparkles, text: 'One-click generation', time: '1 click' },
                  { icon: Zap, text: 'Always on-brand', time: 'Automatic' },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-start gap-4 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-gray-200 mb-1">{item.text}</p>
                      <p className="text-xs text-purple-400 font-semibold">{item.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-8 bg-gray-900/50 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-4">
            <div>
              <p className="text-3xl font-bold text-purple-400">95%</p>
              <p className="text-sm text-gray-500">Time Saved</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <p className="text-3xl font-bold text-indigo-400">10x</p>
              <p className="text-sm text-gray-500">Faster</p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <p className="text-3xl font-bold text-blue-400">$0</p>
              <p className="text-sm text-gray-500">Design Costs</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
