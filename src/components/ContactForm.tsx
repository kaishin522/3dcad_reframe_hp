"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[2rem] p-12 text-center shadow-2xl border border-slate-100 max-w-2xl mx-auto"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="text-primary" size={40} />
        </div>
        <h3 className="text-2xl font-bold text-black mb-4">お問い合わせありがとうございます</h3>
        <p className="text-black/60 leading-relaxed mb-8">
          内容を確認の上、通常1営業日以内に担当者よりご連絡させていただきます。<br />
          今しばらくお待ちください。
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="text-primary font-bold hover:underline"
        >
          フォームに戻る
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative z-10 p-8 md:p-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-black mb-3">お問い合わせフォーム</h2>
        <p className="text-black/60 text-sm font-medium">
          通常1営業日以内にご返信いたします。
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
              貴社名
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">必須</span>
            </label>
            <input 
              required
              type="text" 
              placeholder="例：株式会社リフレーム"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
              お名前
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">必須</span>
            </label>
            <input 
              required
              type="text" 
              placeholder="例：山田 太郎"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
              メールアドレス
              <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">必須</span>
            </label>
            <input 
              required
              type="email" 
              placeholder="例：name@company.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
              電話番号
              <span className="bg-slate-400 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">任意</span>
            </label>
            <input 
              type="tel" 
              placeholder="例：000-0000-0000"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
            お問い合わせ項目
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">必須</span>
          </label>
          <div className="relative">
            <select 
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none cursor-pointer"
            >
              <option value="">選択してください</option>
              <option value="service">サービスについて詳しく知りたい</option>
              <option value="quote">見積もりを依頼したい</option>
              <option value="demo">デモを見たい / オンライン相談</option>
              <option value="other">その他</option>
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-black/40">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-bold text-black ml-1">
            どこでお知りになりましたか？
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm uppercase tracking-tighter font-black">必須</span>
          </label>
          <div className="relative">
            <select 
              required
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 text-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium appearance-none cursor-pointer"
            >
              <option value="">選択してください</option>
              <option value="search">Google / Yahoo! 検索</option>
              <option value="sns">SNS (X / Instagram / Facebook)</option>
              <option value="referral">知人・同業者の紹介</option>
              <option value="ad">インターネット広告</option>
              <option value="event">展示会・イベント</option>
              <option value="other">その他</option>
            </select>
            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-black/40">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 py-4">
          <input 
            required
            type="checkbox" 
            id="privacy"
            className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
          />
          <label htmlFor="privacy" className="text-sm font-medium text-black cursor-pointer">
            <a href="/privacy" target="_blank" className="text-primary underline hover:opacity-80">プライバシーポリシー</a>に同意する
          </label>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="w-full bg-primary text-white py-4.5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-3"
        >
          送信する
          <Send size={20} />
        </motion.button>
      </form>
    </div>
  );
}
