import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift } from 'lucide-react'
import { websiteConfig } from '../data/websiteConfig'
import { audio } from '../utils/audio'

export default function SurpriseGift() {
  const [isOpen, setIsOpen] = useState(false)
  const [isRevealed, setIsRevealed] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const cfg = websiteConfig.surpriseGift

  const handleOpenGift = () => {
    if (!isOpen) {
      audio.playSealBreak()
      audio.playSparkle()
      setIsOpen(true)
      setTimeout(() => setIsRevealed(true), 700)
    }
  }

  // Subtle 3D tilt effect on card when revealed
  useEffect(() => {
    if (!isRevealed || !cardRef.current || !containerRef.current) return

    const card = cardRef.current
    const container = containerRef.current

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      card.style.transition = 'transform 0.15s ease-out'
      card.style.transform = `perspective(1200px) rotateY(${x * 12}deg) rotateX(${-y * 8}deg)`
    }

    const handlePointerLeave = () => {
      card.style.transition = 'transform 0.4s ease-out'
      card.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg) rotate(-2deg)'
    }

    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [isRevealed])

  return (
    <section id="gift" className="relative w-full py-20 sm:py-28 px-4 sm:px-6 bg-[#FFF9F5] overflow-hidden flex flex-col items-center text-center">
      {/* Decorative Corner Florals */}
      <div className="absolute top-0 left-0 w-32 h-32 sm:w-44 sm:h-44 pointer-events-none opacity-40">
        <img src="/assets/flowers/floral-corner.svg" alt="" className="w-full h-full object-contain" />
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 sm:w-44 sm:h-44 pointer-events-none opacity-40 scale-x-[-1]">
        <img src="/assets/flowers/floral-corner.svg" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="site-container relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Hanging Floral Garland */}
        <div className="w-full max-w-xs mb-3 pointer-events-none">
          <img src="/assets/decorations/garland.svg" alt="" className="w-full h-8 object-contain opacity-80" />
        </div>

        {/* Section Tag */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#F7DCE5]/70 border border-[#D8B77E]/50 text-[#674A49] mb-4">
          <Gift className="w-3.5 h-3.5 text-[#C98299]" />
          <span className="font-quicksand text-xs font-bold tracking-[0.2em] uppercase">
            {cfg.heading}
          </span>
          <Gift className="w-3.5 h-3.5 text-[#C98299]" />
        </div>

        <h2 className="font-playfair text-3xl sm:text-5xl text-[#674A49] font-normal mb-2">
          Kado Kecil Untukmu
        </h2>

        <p className="font-cormorant italic text-lg sm:text-xl text-[#C98299] mb-8">
          "{cfg.subtitle}"
        </p>

        {/* Stationery Stage Container (matches .u3 design, responsive) */}
        <div
          ref={containerRef}
          className="relative w-full max-w-[350px] sm:max-w-[420px] min-h-[540px] sm:min-h-[620px] rounded-3xl overflow-hidden shadow-2xl border border-[#D8B77E]/40 flex items-center justify-center select-none"
          style={{
            background: 'radial-gradient(circle at 30% 20%, #fbeaec, #e5b9c2)',
          }}
        >
          {/* Decorative Corner Flowers inside stage */}
          <svg className="absolute left-3 top-4 w-14 h-14 sm:w-16 sm:h-16 pointer-events-none z-20 drop-shadow-md" viewBox="0 0 40 40">
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(0 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(288 20 20)" />
            <circle cx="20" cy="20" r="5" fill="#d9ac5f" />
          </svg>
          <svg className="absolute left-14 top-2 w-9 h-9 sm:w-11 sm:h-11 pointer-events-none z-20 drop-shadow-sm" viewBox="0 0 40 40">
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(0 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(288 20 20)" />
            <circle cx="20" cy="20" r="5" fill="#d9ac5f" />
          </svg>

          {/* Envelope (centered horizontally, shifts down when opened) */}
          <motion.div
            className="absolute w-[86%] h-[220px] sm:h-[250px]"
            style={{
              top: '31%',
              perspective: '900px',
              filter: 'drop-shadow(8px 20px 18px rgba(90, 30, 48, 0.35))',
            }}
            initial={{ y: 0, rotate: 0 }}
            animate={isOpen ? { y: 140, rotate: 7 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: isOpen ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 bg-[#8f3d55] rounded-md" />

            {/* Envelope Pocket */}
            <div
              className="absolute inset-0 z-[2] rounded-md"
              style={{
                background: 'linear-gradient(#c9788f, #b5607a)',
                clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
              }}
            />

            {/* Envelope Flap */}
            <motion.div
              className="absolute inset-0 rounded-t-md origin-top"
              style={{
                background: 'linear-gradient(#b9647d, #d28a9e)',
                clipPath: 'polygon(0 0, 100% 0, 50% 60%)',
                zIndex: isOpen ? 1 : 3,
              }}
              initial={{ rotateX: 0 }}
              animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.65 }}
            />

            {/* Wax Seal Button */}
            <AnimatePresence>
              {!isOpen && (
                <motion.button
                  type="button"
                  aria-label="Buka undangan"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                  onClick={handleOpenGift}
                  className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-[6] w-16 h-16 sm:w-20 sm:h-20 cursor-pointer flex items-center justify-center"
                  style={{
                    borderRadius: '48% 52% 46% 54%',
                    background: 'radial-gradient(circle at 35% 30%, #b8405c, #7c1830)',
                    boxShadow: 'inset 0 0 0 6px #8f2440, inset 3px 3px 12px rgba(0,0,0,0.4), 3px 6px 9px rgba(0,0,0,0.45)',
                  }}
                >
                  <span className="text-[#f3d9a4] font-vibes text-3xl sm:text-4xl leading-none pt-1">
                    A
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Hint text below envelope */}
          <AnimatePresence>
            {!isOpen && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={handleOpenGift}
                className="absolute bottom-[16%] left-0 right-0 z-[6] font-cormorant italic font-medium text-lg sm:text-xl text-[#6b4a4c] cursor-pointer"
              >
                Untuk Annisa, ketuk segelnya
              </motion.p>
            )}
          </AnimatePresence>

          {/* Invitation Card (Hidden & non-blocking until opened) */}
          <motion.div
            ref={cardRef}
            className={`relative z-[10] w-[84%] bg-[#fffaf3] rounded-md px-4 py-6 sm:px-6 sm:py-8 text-center ${
              isOpen ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
            style={{
              boxShadow:
                '1px 1px 0 #ead9c0, 2px 2px 0 #dfcaac, 3px 3px 0 #d3bb9a, 4px 4px 0 #c6ac8a, 14px 24px 36px rgba(80, 20, 40, 0.42)',
            }}
            initial={{ y: 140, scale: 0.5, opacity: 0, rotate: 0 }}
            animate={
              isOpen
                ? { y: 0, scale: 1, opacity: 1, rotate: -2 }
                : { y: 140, scale: 0.5, opacity: 0, rotate: 0 }
            }
            transition={{ duration: 0.95, delay: isOpen ? 0.5 : 0, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Double Gold Border */}
            <div className="absolute inset-2.5 sm:inset-3 border-[3px] border-double border-[#c49a55] rounded-[3px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center justify-center">
              <p className="font-cormorant italic font-medium text-base sm:text-lg text-[#9c4a64] mb-0.5">
                Sebuah undangan istimewa untuk
              </p>

              <p className="font-vibes text-5xl sm:text-6xl leading-[1.15] bg-gradient-to-r from-[#8a2846] via-[#c0697f] to-[#8a2846] bg-clip-text text-transparent mb-2">
                Annisa
              </p>

              <p className="font-dmsans text-[11px] sm:text-xs text-[#6b4a4c] leading-[1.7] max-w-[260px]">
                Dengan segenap rasa sayang, aku mengundangmu
                <br />
                menikmati malam yang hangat bersamaku.
                <br />
                Kehadiranmu adalah hadiah terindah bagiku.
              </p>

              <div className="my-4 py-2.5 px-2 border-t border-b border-[#c49a55] w-[82%]">
                <p className="font-cormorant italic font-medium text-sm sm:text-base text-[#9c4a64]">
                  Sabtu
                </p>
                <p className="font-playfair text-xl sm:text-2xl text-[#6b4a4c] leading-snug">
                  9 Januari 2027
                </p>
                <p className="font-dmsans text-xs text-[#6b4a4c]">
                  Pukul 19.00 WIB
                </p>
              </div>

              <p className="font-playfair text-lg sm:text-xl text-[#6b4a4c]">
                Liep’s Cafe
              </p>
              <p className="font-dmsans text-[11px] text-[#6b4a4c]/85 mt-0.5">
                Jl. Wolter Monginsidi No. 33, Bandar Lampung
              </p>

              <p className="font-cormorant italic font-medium text-sm text-[#9c4a64] mt-4">
                Yang selalu menyayangimu,
              </p>
              <p className="font-vibes text-3xl sm:text-4xl text-[#6b4a4c] leading-none mt-1">
                Rafi
              </p>
            </div>
          </motion.div>

          {/* Bottom Decorative Flowers inside stage */}
          <svg className="absolute right-2 bottom-10 w-14 h-14 sm:w-16 sm:h-16 pointer-events-none z-20 drop-shadow-md" viewBox="0 0 40 40">
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(0 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#d9849b" transform="rotate(288 20 20)" />
            <circle cx="20" cy="20" r="5" fill="#d9ac5f" />
          </svg>
          <svg className="absolute right-12 bottom-3 w-9 h-9 sm:w-11 sm:h-11 pointer-events-none z-20 drop-shadow-sm" viewBox="0 0 40 40">
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#fff3f0" transform="rotate(0 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#fff3f0" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#fff3f0" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#fff3f0" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#fff3f0" transform="rotate(288 20 20)" />
            <circle cx="20" cy="20" r="5" fill="#d9ac5f" />
          </svg>
          <svg className="absolute left-5 bottom-4 w-8 h-8 sm:w-10 sm:h-10 pointer-events-none z-20 drop-shadow-sm" viewBox="0 0 40 40">
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(0 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(72 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(144 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(216 20 20)" />
            <ellipse cx="20" cy="10" rx="8" ry="10" fill="#f4cdd6" transform="rotate(288 20 20)" />
            <circle cx="20" cy="20" r="5" fill="#d9ac5f" />
          </svg>
        </div>
      </div>
    </section>
  )
}
