'use client'

import { Play, Download, Share2, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const demoTemplates = [
  {
    id: 1,
    type: 'Sale',
    title: 'Flash Sale',
    subtitle: '50% OFF',
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    id: 2,
    type: 'Announcement',
    title: 'New Launch',
    subtitle: 'Coming Soon',
    gradient: 'from-purple-600 to-indigo-600',
  },
  {
    id: 3,
    type: 'Event',
    title: 'Join Us',
    subtitle: 'Special Event',
    gradient: 'from-blue-600 to-cyan-600',
  },
];

export function LiveDemoSection() {
  const [selectedTemplate, setSelectedTemplate] = useState(0);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
            <Play className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">Interactive Demo</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            See it in <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">action</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
            Watch your posts come to life in real-time
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Template Selection */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Choose Template</h3>
            {demoTemplates.map((template, idx) => (
              <motion.button
                key={template.id}
                onClick={() => setSelectedTemplate(idx)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedTemplate === idx
                    ? 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border-purple-500/40'
                    : 'bg-gray-900/40 border-white/10 hover:border-white/20'
                } backdrop-blur-sm`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${template.gradient} flex items-center justify-center text-white text-xs font-bold`}>
                    {template.type[0]}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{template.type}</p>
                    <p className="text-gray-500 text-xs">{template.title}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Middle & Right - Live Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden">
              {/* Glow effect */}
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${demoTemplates[selectedTemplate].gradient} opacity-20 rounded-full blur-3xl`} />

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-white">Live Preview</h3>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Post Preview */}
                <motion.div
                  key={selectedTemplate}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                >
                  {/* Post Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      E
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">Ebrandix</h4>
                      <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  {/* Post Content */}
                  <motion.div
                    className={`bg-gradient-to-br ${demoTemplates[selectedTemplate].gradient} rounded-2xl p-12 mb-6 text-center relative overflow-hidden`}
                    initial={{ rotateY: 90 }}
                    animate={{ rotateY: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="relative z-10">
                      <motion.h3
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl font-bold text-white mb-3"
                      >
                        {demoTemplates[selectedTemplate].title}
                      </motion.h3>
                      <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl text-white/90"
                      >
                        {demoTemplates[selectedTemplate].subtitle}
                      </motion.p>
                    </div>
                  </motion.div>

                  {/* Post Caption */}
                  <p className="text-gray-400 mb-4">
                    🎉 Exciting news! Check out our latest update. Don&apos;t miss out!
                  </p>

                  {/* Post Actions */}
                  <div className="flex items-center gap-6 text-gray-500">
                    <button className="flex items-center gap-2 hover:text-red-400 transition-colors">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">234</span>
                    </button>
                    <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">56</span>
                    </button>
                  </div>
                </motion.div>

                {/* Generation Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex items-center justify-between text-sm"
                >
                  <span className="text-gray-500">Ready to download</span>
                  <span className="text-green-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Generated successfully
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
