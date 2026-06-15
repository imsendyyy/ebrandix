'use client'


import { useState } from 'react'
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';


export function InteractiveMockup () {
    const [businessName, setBusinessName] = useState('Ebrandix');
  const [phone, setPhone] = useState('+1 (555) 123-4567');

  return (
    <div className="relative">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-indigo-600/20 to-blue-600/20 rounded-3xl blur-3xl" />
      
      <div className="relative bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        {/* Input Section */}
        <motion.div
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/5"
          whileHover={{ borderColor: 'rgba(139, 92, 246, 0.3)' }}
        >
          <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wide">
            Business Details
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                placeholder="Your Business"
              />
            </div>
            
            <div>
              <label className="text-xs text-gray-500 mb-2 block">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-2 block">Logo</label>
              <div className="w-full bg-gray-900/50 border border-dashed border-white/10 rounded-xl px-4 py-8 text-center cursor-pointer hover:border-purple-500/50 transition-colors">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl mx-auto mb-2 flex items-center justify-center text-white font-bold text-xl">
                  E
                </div>
                <p className="text-xs text-gray-500">Upload or drag & drop</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="flex justify-center mb-6"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-white rotate-90" />
          </div>
        </motion.div>

        {/* Generated Post Preview */}
        <motion.div
          className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              E
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">{businessName}</h4>
              <p className="text-gray-500 text-xs">{phone}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600/20 via-indigo-600/20 to-blue-600/20 rounded-xl p-8 mb-4 text-center border border-purple-500/20">
            <h3 className="text-2xl font-bold text-white mb-2">
              Special Offer!
            </h3>
            <p className="text-purple-300 text-lg">
              20% Off This Week
            </p>
          </div>

          <p className="text-gray-400 text-sm">
            🎉 Exclusive deal for our customers! Contact us today.
          </p>
        </motion.div>

        <motion.div
          className="mt-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="text-xs text-green-400 flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Generated in 0.3 seconds
          </span>
        </motion.div>
      </div>
    </div>
  );

}