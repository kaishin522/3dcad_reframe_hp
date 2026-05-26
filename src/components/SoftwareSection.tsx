"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function SoftwareSection() {
  const softwares = [
    {
      name: "TREND-CORE",
      company: "福井コンピュータ",
      status: "メイン対応",
      image: "/software-trendcore.png",
      scale: "scale-[1.3]",
      available: true,
    },
    {
      name: "TREND-POINT",
      company: "福井コンピュータ",
      status: "点群処理・連携",
      image: "/software-trendpoint-v2.png",
      scale: "scale-[1.2]",
      available: true,
    },
    {
      name: "EX-TREND武蔵",
      company: "福井コンピュータ",
      status: "データ連携",
      image: "/software-musashi.png",
      scale: "scale-[2.0]",
      available: true,
    },
    {
      name: "Civil 3D / Navisworks",
      company: "Autodesk",
      status: "未対応",
      images: ["/software-civil3d.png", "/software-navisworks.png"],
      scale: "scale-90",
      available: false,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            対応<span className="text-primary">ソフトウェア</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {softwares.map((soft, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 border-2 flex flex-col items-center justify-center text-center transition-all ${
                soft.available
                  ? "bg-white border-primary/60 shadow-[0_0_20px_rgba(0,229,255,0.15)] group hover:shadow-[0_0_30px_rgba(0,229,255,0.25)] hover:border-primary"
                  : "bg-slate-50/50 border-slate-100/60 opacity-80 group hover:opacity-100 hover:shadow-[0_0_20px_rgba(0,0,0,0.05)] hover:border-slate-300"
              }`}
            >
              {/* 対応中バッジ */}
              {soft.available && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-primary text-secondary text-xs font-black px-4 py-1.5 rounded-full whitespace-nowrap shadow-md tracking-wider">
                    ✓ 対応中
                  </span>
                </div>
              )}

              {/* Coming soon badge */}
              {!soft.available && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="bg-slate-400 text-white text-xs font-black px-4 py-1.5 rounded-full whitespace-nowrap shadow-sm tracking-wider">
                    未対応
                  </span>
                </div>
              )}

              <div className={`w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 overflow-hidden p-4 border transition-transform ${soft.available ? "border-primary/20 group-hover:scale-110" : "border-slate-50"}`}>
                {soft.images ? (
                  <div className="relative w-full h-full flex items-center justify-center gap-1">
                    <div className="relative w-[50%] h-[50%] -mr-3 z-10 transition-transform duration-300 group-hover:-translate-x-2 group-hover:scale-110 group-hover:rotate-[-5deg]">
                      <Image
                        src={soft.images[0]}
                        alt={soft.name}
                        fill
                        className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.12)]"
                      />
                    </div>
                    <div className="relative w-[50%] h-[50%] z-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110 group-hover:rotate-[5deg]">
                      <Image
                        src={soft.images[1]}
                        alt={soft.name}
                        fill
                        className="object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.12)]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className={`relative w-full h-full transition-transform ${soft.scale}`}>
                    <Image
                      src={soft.image || ""}
                      alt={soft.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                )}
              </div>
              <h3 className={`font-bold mb-1 text-black`}>{soft.name}</h3>
              <p className="text-black opacity-50 text-[11px] mb-3 font-bold">{soft.company}</p>
              <span className={`px-3 py-1 border rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${
                soft.available
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-slate-100 border-slate-200 text-slate-400"
              }`}>
                {soft.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
