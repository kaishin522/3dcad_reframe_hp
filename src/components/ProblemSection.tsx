"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";

type ProblemCard = {
  number: string;
  image: string;
  title: ReactNode;
  desc: string;
};

const problems: ProblemCard[] = [
  {
    number: "01",
    image: "/images/problems/problem-1.png",
    title: (
      <>
        <span className="text-primary">3D提出</span>
        を求められるのに、
        <br />
        社内に触れる人がいない
      </>
    ),
    desc: "国交省の発注工事などでBIM/CIMに対応した「3Dモデルの提出」が増えています。しかし、社内で3D-CADに触れる人材がおらず、結局は現場の監督が夜遅くまでCADをいじる羽目に…。",
  },
  {
    number: "02",
    image: "/images/problems/problem-2.png",
    title: (
      <>
        <span className="text-primary">外注費＋ソフト代</span>
        が高すぎて
        <br />
        導入できない
      </>
    ),
    desc: "一般的なCAD外注では、人件費に加え「高額なソフト利用料」が上乗せされるケースが多く、月額固定費が数十万円単位となり、導入のハードルが非常に高い状況です。",
  },
  {
    number: "03",
    image: "/images/problems/problem-3.png",
    title: (
      <>
        現場を知らない外注で、
        <br />
        結局
        <span className="text-primary">やり直し</span>
        になる
      </>
    ),
    desc: "「図面通りに作っても、現場で納まりが悪かったり干渉が発生する」など、設計者が現場のことを知らないと実際の施工時に手戻りが発生し、時間とコストの無駄が生じます。",
  },
];

export default function ProblemSection() {
  return (
    <section id="problems" className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            こんな<span className="text-primary">お悩み</span>ありませんか？
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-14 max-w-[1320px] mx-auto">
          {problems.map((problem, index) => (
            <motion.article
              key={problem.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.55 }}
              className="relative flex flex-col bg-white rounded-2xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.09)] transition-shadow duration-300 overflow-hidden"
            >
              <div className="flex items-center justify-center px-6 pt-10 pb-4 min-h-[240px] md:min-h-[260px]">
                <div className="relative w-full h-[210px] md:h-[230px]">
                  <Image
                    src={problem.image}
                    alt={`お悩み${problem.number}のイラスト`}
                    fill
                    unoptimized
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 90vw, 420px"
                  />
                </div>
              </div>

              <div className="px-7 pb-10 md:px-9 md:pb-11 flex-1 flex flex-col">
                <h3 className="text-base md:text-lg font-black text-[#0a2d36] leading-relaxed mb-5 text-center">
                  {problem.title}
                </h3>

                <p className="text-sm md:text-[15px] text-slate-600 font-medium leading-[1.9] text-left">
                  {problem.desc}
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
          className="mt-14 md:mt-20 text-center"
        >
          <p className="text-lg md:text-2xl lg:text-3xl font-black text-[#0a2d36] leading-relaxed">
            BIM/CIMの対応や図面作成で、
            <br className="md:hidden" />
            こんな課題を抱えていませんか？
          </p>
          <p className="mt-4 md:mt-6 text-2xl md:text-3xl lg:text-4xl font-black text-primary leading-tight">
            <span className="text-[#0a2d36]">リフレームなら</span>
            <span className="text-primary">依頼一つで解決！</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
