"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type StrengthItem = {
  title: ReactNode;
  desc: string;
};

const strengths: StrengthItem[] = [
  {
    title: (
      <>
        現場感覚を持つ<span className="text-primary">オペレーター</span>
      </>
    ),
    desc: "元請現場監督の経験者が案件を担当。現場の納まりや施工手順を理解した高精度なモデリングを実現します。",
  },
  {
    title: (
      <>
        初期投資・固定費<span className="text-primary">0円</span>のライセンス相互運用
      </>
    ),
    desc: "貴社の余剰ライセンス（クラウドキー等）を活用。高性能リモートサーバー環境で、追加コストゼロで稼働できます。",
  },
  {
    title: (
      <>
        TREND-CORE対応・<span className="text-primary">電子納品完全準拠</span>
      </>
    ),
    desc: "道路・河川・構造物など、あらゆる工種・LODに対応。テキストベースで正確な成果品を納品します。",
  },
  {
    title: (
      <>
        徹底した<span className="text-primary">情報漏洩防止</span>対策
      </>
    ),
    desc: "案件ごとにフォルダを完全隔離。通信・データ保存も暗号化し、安心のセキュリティ体制を整えています。",
  },
];

const compareItems = [
  {
    label: "初期費用",
    reframe: "0円",
    competitor1: "10〜50万円",
    competitor2: "0円",
  },
  {
    label: "月額固定費",
    reframe: "0円",
    competitor1: "5〜20万円",
    competitor2: "10〜30万円",
  },
  {
    label: "ソフト費用",
    reframe: "貴社ライセンスを活用",
    competitor1: "外注側のリース料が上乗せ",
    competitor2: "高額なリース料が必要",
  },
  {
    label: "担当者",
    reframe: "元請現場監督経験者",
    competitor1: "一般オペレーター（現場未経験も多い）",
    competitor2: "社内担当者が管得必要",
  },
  {
    label: "納期対応",
    reframe: "柔軟・スピーディー（急な変更にも対応）",
    competitor1: "契約・調整に時間",
    competitor2: "社内リソース次第",
  },
  {
    label: "情報管理",
    reframe: "完全隔離・暗号化で安心",
    competitor1: "案件が混在するリスクあり",
    competitor2: "社内管理の負担大",
  },
  {
    label: "総合コスト",
    reframe: "圧倒的に安い",
    competitor1: "高額になりがち",
    competitor2: "高額になりがち",
  },
];

export default function StrengthSection() {
  return (
    <section id="strengths" className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            私たちの<span className="text-primary">強み</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-[1080px] mx-auto mb-16 md:mb-20">
          {strengths.map((item, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.55 }}
              className="flex flex-col bg-white rounded-2xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_32px_rgba(0,0,0,0.09)] transition-shadow duration-300 px-7 py-9 md:px-9 md:py-10"
            >
              <h3 className="text-lg md:text-xl font-black text-[#0a2d36] leading-relaxed mb-5">
                {item.title}
              </h3>
              <p className="text-sm md:text-[15px] text-slate-600 font-medium leading-[1.9]">
                {item.desc}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-[1080px] mx-auto rounded-2xl border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden bg-white"
        >
          <div className="px-6 md:px-10 pt-8 pb-4 border-b border-slate-100">
            <h3 className="text-xl md:text-2xl font-black text-[#0a2d36] text-center">
              他社・他手法との<span className="text-primary">比較</span>
            </h3>
          </div>

          <div className="overflow-x-auto px-4 md:px-6 py-6 md:py-8">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left text-slate-500 font-bold text-xs pb-4 pr-4 w-28">
                    比較項目
                  </th>
                  <th className="text-center pb-4 px-3 font-black text-[#0a2d36] text-sm">
                    RE:FRAME
                  </th>
                  <th className="text-center text-slate-500 font-bold text-xs pb-4 px-3">
                    一般的なCAD外注
                  </th>
                  <th className="text-center text-slate-500 font-bold text-xs pb-4 px-3">
                    CADソフトリース利用
                  </th>
                </tr>
              </thead>
              <tbody>
                {compareItems.map((item, index) => (
                  <tr
                    key={index}
                    className="border-t border-slate-100"
                  >
                    <td className="py-3.5 pr-4 text-slate-500 text-xs font-bold align-top">
                      {item.label}
                    </td>
                    <td className="py-3.5 px-3 text-center align-top">
                      <span className="font-bold text-sm text-primary leading-relaxed block">
                        {item.reframe}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-center align-top">
                      <span className="text-slate-500 text-xs leading-relaxed block">
                        {item.competitor1}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-center align-top">
                      <span className="text-slate-500 text-xs leading-relaxed block">
                        {item.competitor2}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-14 md:mt-16 text-center"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-secondary font-black text-xl md:text-2xl lg:text-3xl px-14 py-6 md:px-20 md:py-8 rounded-full shadow-2xl shadow-primary/30 hover:shadow-[0_15px_40px_rgba(0,229,255,0.4)] transition-all tracking-wide"
          >
            資料請求・お問い合わせはこちら
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
