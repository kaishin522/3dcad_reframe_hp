"use client";

import { motion } from "framer-motion";
import { Mail, Phone, ArrowRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import ContactForm from "./ContactForm";

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden">
      {/* Integrated Contact & Flow Section */}
      <div className="bg-slate-50 relative z-10 pt-20 md:pt-24 pb-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-primary mb-6">お問い合わせ</h2>
            <p className="text-black/60 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
              料金・サービス内容・その他に関するご質問やご相談は、<br className="hidden md:block" />
              こちらのフォームからお気軽にお送りください。
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
            
            {/* Form Section (Left) */}
            <div className="lg:w-2/3 w-full">
              <ContactForm />
            </div>

            {/* Flow Section (Right) */}
            <div className="lg:w-1/3 w-full bg-primary relative p-8 md:p-10 flex flex-col justify-center">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-white rounded-full"></span>
                  導入の流れ
                </h2>
                <div className="space-y-0 relative">
                  {[
                    { step: "01", title: "お問い合わせ", desc: "フォームよりご相談ください。" },
                    { step: "02", title: "ヒアリング", desc: "課題や案件内容をお伺いします。" },
                    { step: "03", title: "お見積もり", desc: "最適なプランをご提案します。" },
                    { step: "04", title: "制作開始", desc: "高品質なモデルを作成します。" },
                    { step: "05", title: "納品", desc: "データ確認後、納品となります。" }
                  ].map((item, idx, array) => (
                    <div key={idx} className="relative flex gap-5 pb-7 last:pb-0">
                      {/* Line */}
                      {idx !== array.length - 1 && (
                        <div className="absolute left-6 top-10 bottom-0 w-px bg-white/20"></div>
                      )}
                      
                      <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center text-white font-black text-lg">
                        {item.step}
                      </div>
                      
                      <div className="pt-2">
                        <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                        <p className="text-white/80 text-sm leading-relaxed font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-black border-t border-white/5 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-10 h-10 overflow-hidden flex-shrink-0">
                  <Image
                    src="/reframe-logo-v3.png"
                    alt="RE:FRAME Logo Mark"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="relative h-6 w-40 overflow-hidden flex-shrink-0">
                  <Image
                    src="/reframe-text-logo-v4.png"
                    alt="RE:FRAME Text Logo"
                    fill
                    className="object-contain object-left"
                  />
                </div>
              </div>
              <p className="text-white/40 text-sm max-w-md font-medium leading-relaxed">
                建設業向け BIM/CIM 3D CAD BPOサービス<br />
                現場目線の技術力で、建設DXを強力にサポートします。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-widest uppercase">メニュー</h4>
                <div className="flex flex-col gap-2">
                  <a href="#services" className="text-white/40 hover:text-primary transition-colors text-sm font-medium">サービス内容</a>
                  <a href="#strengths" className="text-white/40 hover:text-primary transition-colors text-sm font-medium">強み</a>
                  <a href="#profile" className="text-white/40 hover:text-primary transition-colors text-sm font-medium">プロフィール</a>
                  <a href="#faq" className="text-white/40 hover:text-primary transition-colors text-sm font-medium">よくある質問</a>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-widest uppercase">オフィス</h4>
                <p className="text-white/40 text-sm font-medium leading-relaxed">
                  〒920-0851<br />
                  石川県金沢市笠市町2-10
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-white font-bold text-sm tracking-widest uppercase">お問い合わせ</h4>
                <div className="flex flex-col gap-2">
                  <a href="mailto:yamakai522@icloud.com" className="text-white/40 hover:text-primary transition-colors text-sm font-medium flex items-center gap-2">
                    <Mail size={14} />
                    yamakai522@icloud.com
                  </a>
                  <a href="tel:08058555418" className="text-white/40 hover:text-primary transition-colors text-sm font-medium flex items-center gap-2">
                    <Phone size={14} />
                    080-5855-5418
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs font-medium tracking-widest">
              © 2026 RE:FRAME All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-white/20 hover:text-white transition-colors text-xs font-medium uppercase tracking-widest">プライバシーポリシー</a>
              <a href="#" className="text-white/20 hover:text-white transition-colors text-xs font-medium uppercase tracking-widest">利用規約</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
