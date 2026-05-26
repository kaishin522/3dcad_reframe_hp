"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, ArrowRight, Star, Check, Plus, Clock, FileText, Layers, Video, ShieldAlert, UserCheck, Zap, Database, Users, ShieldCheck, MapPin, PlayCircle } from "lucide-react";

export default function PricingSection() {
  const projectPlans = [
    {
      name: "3Dモデル作成",
      title: "モデリング",
      price: "300,000",
      desc: "構造物、地形、既存インフラの3次元化を承ります。",
      features: [
        "i-Construction対応",
        "BIM/CIM原則適用案件対応",
        "TREND-COREによる高精度モデル",
        "干渉チェック報告書（オプション）",
        "属性情報の付与（オプション）",
        "IFC・J-LandXML出力対応"
      ],
      isPopular: false
    },
    {
      name: "4D施工シミュレーション",
      title: "シミュレーション",
      price: "500,000",
      desc: "施工ステップの可視化で合意形成を加速します。",
      features: [
        "施工ステップ動画作成",
        "重機配置・稼働範囲検討",
        "仮設構造物の検討",
        "住民説明用ビジュアル作成",
        "技術提案・入札用資料対応",
        "ナレーション・テロップ（オプション）"
      ],
      isPopular: true
    },
    {
      name: "CIM書類作成・管理",
      title: "書類作成",
      price: "100,000",
      desc: "煩雑なCIM関連書類の作成を代行します。",
      features: [
        "実施計画書の作成支援",
        "段階モデル確認書の作成",
        "CIM完了報告書の作成",
        "国交省最新要領への準拠",
        "電子納品データの作成代行",
        "協議資料の作成支援"
      ],
      isPopular: false
    }
  ];

  const options = [
    { name: "属性情報フル付与", price: "+100,000円〜", icon: Database },
    { name: "IFC・J-LandXML出力", price: "+50,000円〜", icon: Check },
    { name: "住民説明用動画", price: "+300,000円〜", icon: Users },
    { name: "干渉チェック報告", price: "+200,000円〜", icon: ShieldCheck },
    { name: "現場立ち会い追加", price: "30,000円/回", icon: MapPin },
    { name: "短納期対応", price: "+30%〜", icon: Zap },
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            シンプルな<span className="text-primary">料金プラン</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        {/* Project Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          {projectPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col ${plan.isPopular ? 'ring-2 ring-primary' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-[11px] font-black tracking-widest px-6 py-1.5 rounded-full shadow-lg shadow-primary/20">
                  おすすめ
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-primary font-black text-xs tracking-widest mb-1 uppercase">{plan.title}</h4>
                <h3 className="text-xl font-black text-black mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-[13px] font-bold min-h-[40px]">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1 text-black">
                  <span className="text-4xl font-black">
                    {plan.price}
                  </span>
                  <span className="text-lg font-bold">円〜</span>
                </div>
                <p className="text-slate-400 text-[11px] font-bold mt-1">※表示価格は税別です</p>
              </div>

              <a 
                href="#contact"
                className="w-full py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all mb-8 bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-dark"
              >
                見積もりを依頼する
                <ArrowRight size={18} />
              </a>

              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-4 h-4 bg-primary/10 rounded-full flex items-center justify-center">
                      <Check size={10} className="text-primary" />
                    </div>
                    <span className="text-xs font-bold text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Options Section */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/30">
            <div className="text-center mb-12">
              <h3 className="text-xl md:text-2xl font-bold text-black">オプション・追加対応</h3>
              <p className="text-slate-400 text-sm font-medium mt-2">詳細をお伺いした上で、正式なお見積もりを提示させていただきます。</p>
            </div>
            
            <div className="max-w-4xl mx-auto overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-4 text-xs font-black text-slate-400 uppercase tracking-widest">対応項目</th>
                    <th className="py-4 px-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">参考価格</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {options.map((opt, i) => (
                    <tr key={i} className="group hover:bg-slate-50/80 transition-colors">
                      <td className="py-5 px-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-white group-hover:shadow-sm transition-all">
                            <opt.icon size={20} />
                          </div>
                          <span className="text-sm md:text-base font-bold text-black">{opt.name}</span>
                        </div>
                      </td>
                      <td className="py-5 px-4 text-right">
                        <span className="text-black font-black text-sm md:text-base">{opt.price}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <a
            href="#contact"
            className="bg-primary hover:bg-primary-dark text-white px-12 py-6 rounded-full font-black text-xl flex items-center gap-4 shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 group"
          >
            <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-colors">
              <FileText size={24} />
            </div>
            <span>詳しい資料をダウンロードする</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
