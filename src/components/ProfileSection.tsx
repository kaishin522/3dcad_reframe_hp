"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const PROFILE_IMG = {
  src: "/representative-profile.png",
  width: 1012,
  height: 1521,
};


const HELMET_IMG = {
  src: "/images/helmet-no-black.png",
  width: 1024,
  height: 1024,
};

const helmetVariants = {
  off: {
    opacity: 0,
    y: -200,
    rotate: -8,
    scale: 0.92,
    transition: {
      opacity: { duration: 0.08, delay: 0.05 },
      y: { duration: 0.14, ease: [0.45, 0, 1, 1] as const },
      rotate: { duration: 0.14, ease: [0.45, 0, 1, 1] as const },
      scale: { duration: 0.14, ease: [0.45, 0, 1, 1] as const },
    },
  },
  on: {
    opacity: 1,
    y: [-200, 14, 0],
    rotate: [-8, 2, 0],
    scale: [0.94, 1.06, 1],
    transition: {
      opacity: { duration: 0.01 },
      y: {
        duration: 0.22,
        times: [0, 0.68, 1],
        ease: [0.22, 0.03, 0.2, 1] as const,
      },
      rotate: {
        duration: 0.22,
        times: [0, 0.68, 1],
        ease: [0.22, 0.03, 0.2, 1] as const,
      },
      scale: {
        duration: 0.22,
        times: [0, 0.68, 1],
        ease: [0.22, 0.03, 0.2, 1] as const,
      },
    },
  },
};

const highlights: string[] = [
  "一級土木施工管理技士補（国家資格）",
  "北陸大手ゼネコンにて、２年目で国土交通省管轄工事の現場代理人を経験",
  "北陸農政局発注の10億円規模工事に従事",
  "TREND-COREによる3次元CADオペレーション",
  "建設業向けWeb制作・ホームページ制作",
  "CCUS（建設キャリアアップシステム）登録代行",
];

export default function ProfileSection() {
  const [isHelmetOn, setIsHelmetOn] = useState(false);

  return (
    <section id="profile" className="py-20 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            代表<span className="text-primary">プロフィール</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* 装飾：右側の水色枠線（塗りつぶしなし） */}
          <div
            className="hidden lg:block absolute top-10 bottom-10 right-0 w-[68%] rounded-[2.5rem] border-[3px] border-primary"
            aria-hidden
          />


          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 lg:items-end">
            {/* 左：透過PNGの人物＋手書きサイン */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end items-end lg:pl-6"
            >
              {/* 手書きサイン（頭の後ろに透かしのように配置） */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4 }}
                className="absolute top-[2%] left-1/2 -translate-x-1/2 z-0 w-[110%] max-w-[560px] pointer-events-none"
                aria-hidden
              >
                <Image
                  src="/signature-kaishin.png"
                  alt=""
                  width={1133}
                  height={447}
                  unoptimized
                  className="w-full h-auto opacity-100"
                />
              </motion.div>

              <div 
                className="relative z-10 inline-block cursor-pointer group"
                onClick={() => setIsHelmetOn(!isHelmetOn)}
                title="クリックでヘルメットを着脱"
              >
                <Image
                  src={PROFILE_IMG.src}
                  alt="代表 山内 快心"
                  width={PROFILE_IMG.width}
                  height={PROFILE_IMG.height}
                  unoptimized
                  priority
                  className="h-[380px] sm:h-[460px] lg:h-[580px] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,95,115,0.22)]"
                />

                {/* ヘルメット：背景切り抜き済み、頭サイズに合わせて配置 */}
                <motion.div
                  className="absolute left-[51%] top-[-14%] z-20 w-[84%] -translate-x-1/2 pointer-events-none"
                  style={{ transformOrigin: "50% 88%" }}
                  aria-hidden
                  variants={helmetVariants}
                  initial="off"
                  animate={isHelmetOn ? "on" : "off"}
                >
                  <Image
                    src={HELMET_IMG.src}
                    alt=""
                    width={HELMET_IMG.width}
                    height={HELMET_IMG.height}
                    unoptimized
                    className="w-full h-auto scale-y-[0.95] scale-x-[0.93]"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* 右：プロフィール情報 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-7 lg:py-16 lg:pr-16 lg:pl-12 px-1"
            >
              {/* タイトルブロック */}
              <div className="mb-10">
                <span className="block text-base md:text-lg font-black text-[#0a2d36] tracking-[0.25em] mb-5">
                  代表 / 23歳
                </span>

                <h3 className="text-3xl md:text-4xl lg:text-[2.6rem] font-black text-[#0a2d36] leading-none tracking-tight">
                  山内 快心
                </h3>
                <p className="mt-3 text-sm md:text-base font-bold text-[#0a2d36]/80 tracking-[0.2em]">
                  KAISHIN&nbsp;YAMAUCHI
                </p>
              </div>

              {/* メッセージ */}
              <blockquote className="relative mb-10 pl-6 border-l-[3px] border-secondary">
                <p className="text-[#0a2d36] font-bold text-base md:text-lg leading-[1.9]">
                  北陸の建設業を、<span className="text-primary">3Dモデルの力</span>で次のステージへ。
                  <br />
                  現場を知るからこそ作れる、本物のCIMモデルがあります。
                </p>
              </blockquote>

              {/* 経歴・スキル */}
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <h4 className="text-lg md:text-xl font-black text-primary tracking-[0.15em] shrink-0">
                    経歴・スキル
                  </h4>
                  <span className="h-px flex-1 bg-[#0a2d36]/30" aria-hidden />
                </div>

                <ul className="space-y-3.5">
                  {highlights.map((text, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.07 }}
                      className="flex items-start gap-3.5"
                    >
                      <span
                        className="mt-[10px] h-1.5 w-1.5 rounded-full bg-secondary shrink-0"
                        aria-hidden
                      />
                      <span className="text-[#0a2d36] font-semibold text-sm md:text-[15px] leading-[1.85]">
                        {text}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
