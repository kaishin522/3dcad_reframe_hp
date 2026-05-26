"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";

type ServiceItem = {
  image: string;
  title: ReactNode;
  desc: string;
};

const services: ServiceItem[] = [
  {
    image: "/images/services/service-1-modeling.png",
    title: (
      <>
        <span className="text-primary">BIM/CIM</span>
        3Dモデル制作代行
      </>
    ),
    desc: "道路・河川・構造物など、TREND-COREを用いた高精度な3Dモデルを制作。現場の納まりを理解したプロが、設計から成果品まで一貫して対応します。",
  },
  {
    image: "/images/services/service-2-delivery.png",
    title: (
      <>
        国交省<span className="text-primary">電子納品</span>対応
      </>
    ),
    desc: "発注者要件に沿ったJ-LandXML等の形式で納品。属性情報の付与やLOD指定にも対応し、提出資料の作成までお任せいただけます。",
  },
  {
    image: "/images/services/service-3-license.png",
    title: (
      <>
        余剰ライセンス活用
        <span className="text-primary">（初期・固定費0円）</span>
      </>
    ),
    desc: "貴社が保有するTREND-CORE等のクラウドキーを活用。ソフト利用料の上乗せなく、初期費用・月額固定費0円で代行稼働が可能です。",
  },
  {
    image: "/images/services/service-4-support.png",
    title: (
      <>
        CCUS登録代行・<span className="text-primary">Web制作</span>
      </>
    ),
    desc: "建設キャリアアップシステム（CCUS）の登録代行や、建設業向けホームページ制作など、3Dモデル周辺の業務もワンストップでサポートします。",
  },
];

export default function ServiceSection() {
  return (
    <section id="services" className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            <span className="text-primary">サービス</span>内容
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 max-w-[1320px] mx-auto">
          {services.map((service, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              className="relative flex flex-col bg-white rounded-2xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.09)] transition-shadow duration-300 overflow-hidden"
            >
              <div className="flex items-center justify-center px-6 pt-10 pb-4 min-h-[220px] md:min-h-[240px]">
                <div className="relative w-full h-[190px] md:h-[210px]">
                  <Image
                    src={service.image}
                    alt={`サービス${index + 1}のイラスト`}
                    fill
                    unoptimized
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 90vw, 560px"
                  />
                </div>
              </div>

              <div className="px-7 pb-10 md:px-9 md:pb-11 flex-1 flex flex-col">
                <h3 className="text-base md:text-lg font-black text-[#0a2d36] leading-relaxed mb-5 text-center">
                  {service.title}
                </h3>
                <p className="text-sm md:text-[15px] text-slate-600 font-medium leading-[1.9] text-left">
                  {service.desc}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-14 md:mt-16 text-center max-w-3xl mx-auto"
        >
          <p className="text-base md:text-lg text-slate-600 font-medium leading-[1.9]">
            貴社の余剰ライセンスを活用し、現場感覚のプロが
            <span className="text-[#0a2d36] font-bold">高精度な3Dモデルと電子納品データ</span>
            を作成します。
          </p>
        </motion.div>
      </div>
    </section>
  );
}
