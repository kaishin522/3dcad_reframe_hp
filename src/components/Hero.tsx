"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";


export default function Hero() {


  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-secondary pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay - スマホ：全体に白スモーク */}
        <div
          className="md:hidden absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.66) 40%, rgba(255,255,255,0.60) 70%, rgba(255,255,255,0.54) 100%)",
          }}
        />

        {/* Overlay - 左半分に白スモーク（中央寄りまで延伸、切れ端は多段フェード） */}
        <div
          className="hidden md:block absolute inset-0 z-20"
          style={{
            background:
              "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.98) 16%, rgba(255,255,255,0.94) 32%, rgba(255,255,255,0.86) 48%, rgba(255,255,255,0.68) 58%, rgba(255,255,255,0.48) 68%, rgba(255,255,255,0.26) 78%, rgba(255,255,255,0.1) 88%, transparent 100%)",
          }}
        />
      </div>

      {/* Main Content Layout */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left: Clean Typography */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center md:items-start text-center md:text-left lg:w-[50%]"
          >
            <div className="mb-8">
              <span className="text-[#0a2d36] font-black tracking-[0.3em] uppercase text-2xl md:text-4xl block">BIM／CIM代行</span>
            </div>
            
            <h1 className="flex flex-col items-center md:items-start gap-2 md:gap-4 font-black text-[#0a2d36] leading-[1.1] tracking-tighter">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl whitespace-nowrap"
              >
                建設の未来を、
              </motion.div>
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl whitespace-nowrap"
              >
                <span className="text-primary inline-block">
                  3次元CAD
                </span>
                で再構築
              </motion.div>
            </h1>

            <p className="text-slate-700 font-bold text-xl mt-8 max-w-2xl leading-relaxed">
              国土交通省の公共工事での現場代理人経験を持つオペレーターが、<br />
              <span className="text-primary font-black">TREND-CORE</span>を駆使し、高品質な3Dモデリングを提供します。
            </p>

            <div className="mt-12 flex justify-center md:justify-start w-full">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="bg-black hover:bg-neutral-900 text-white px-16 md:px-24 lg:px-28 py-6 md:py-7 rounded-full font-black tracking-widest uppercase text-xl md:text-2xl shadow-[0_20px_50px_rgba(0,0,0,0.35)] inline-flex items-center gap-5 transition-all min-w-[320px] md:min-w-[420px] justify-center"
              >
                <div className="relative w-10 h-10 md:w-12 md:h-12 shrink-0">
                  <Image
                    src="/reframe-logo-v3.png"
                    alt="RE:FRAME Logo"
                    fill
                    className="object-contain"
                  />
                </div>
                <span>無料相談を申し込む</span>
                <ArrowRight size={28} className="ml-2" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Laptop Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block lg:w-[50%] relative"
          >
            <div className="relative ml-auto mr-0 w-full max-w-[800px] aspect-[1.5] scale-110 lg:scale-125 xl:scale-110 transform-gpu origin-right lg:translate-x-8 xl:translate-x-12">
              <Image 
                src="/images/hero-laptop.png" 
                alt="3DCAD CIM Laptop" 
                fill 
                className="object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.4)]"
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>


    </section>
  );
}
