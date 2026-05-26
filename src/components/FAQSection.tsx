"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "対応可能なCADソフトは何ですか？",
    answer: "TREND-CORE（福井コンピュータ）およびEX-TREND武蔵をメインに使用しております。Autodesk Civil 3DやNavisworksにつきましては今後対応予定です。その他のソフトについても、IFCやJ-LandXML形式を介した連携が可能ですので、お気軽にご相談ください。"
  },
  {
    question: "費用はどのくらいかかりますか？",
    answer: "モデル作成であれば15万円〜、施工シミュレーションであれば50万円〜を目安としております。構造物の複雑さや、付与する属性情報の量によって変動いたします。まずはお話をお伺いし、無料でお見積もりを提示させていただきます。"
  },
  {
    question: "急ぎの案件でも対応可能ですか？",
    answer: "はい、可能です。弊社の強みは現場代理人経験者によるスピード感のある制作です。スケジュールが厳しい場合でも、効率的なモデリング手法をご提案し、納期に間に合うよう柔軟に対応いたします。"
  },
  {
    question: "BIM/CIMの知識が全くなくても依頼できますか？",
    answer: "もちろんです。発注者への説明資料作成や、現場での活用方法など、実務に即した形でサポートさせていただきます。何をどう進めればいいか分からないという段階からのご相談も歓迎しております。"
  },
  {
    question: "納品データはどのような形式ですか？",
    answer: "TREND-COREのオリジナルデータ（.fcm）に加え、IFC、J-LandXML、3DS、OBJ、DWGなど、お客様の環境に合わせた最適な形式で納品いたします。電子納品への対応もお任せください。"
  },
  {
    question: "打ち合わせは対面ですか、オンラインですか？",
    answer: "基本的にはZoomやTeamsを活用したオンライン打ち合わせをお願いしておりますが、北陸エリア（石川・富山）であれば、現場や事務所での対面打ち合わせ・現場立ち会いも柔軟に対応いたします。"
  },
  {
    question: "資料請求だけでも大丈夫ですか？",
    answer: "はい、大歓迎です。弊社のサービス概要、具体的な制作実績、料金の目安などをまとめたPDF資料をすぐにお送りいたします。まずはお気軽にフォームよりお問い合わせください。"
  },
  {
    question: "修正依頼には対応してもらえますか？",
    answer: "はい、納品前のモデル確認時にご要望を伺い、修正対応を行います。納品後の大幅な設計変更に伴う修正については別途お見積もりとなりますが、軽微な調整であれば柔軟に対応させていただきます。"
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="pt-24 pb-16 md:pb-20 bg-gradient-to-b from-white via-slate-50/60 to-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
              よくある<span className="text-primary">質問</span>
            </h2>
            <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
            <p className="text-slate-500 mt-6 font-medium">サービスに関する疑問点はこちらをご確認ください。</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-slate-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-black text-sm shrink-0">
                      Q
                    </div>
                    <span className="font-bold text-black md:text-lg">{faq.question}</span>
                  </div>
                  <div className={`shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                    {openIndex === index ? (
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white">
                        <Minus size={20} />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                        <Plus size={20} />
                      </div>
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-slate-50">
                        <p className="text-slate-600 leading-relaxed font-medium pl-10">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
