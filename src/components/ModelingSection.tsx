"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Clock, FileDown } from "lucide-react";
import Image from "next/image";

export default function ModelingSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const examples = [
    {
      title: "土工(道路 切土・盛土)",
      desc: "道路計画断面や造成計画に基づき、切土・盛土の精密な3Dモデルを構築。現況地形との計画差分による土量計算（切り盛り）を瞬時に可視化します。",
      duration: "最短 3営業日〜",
      output: "3D土工モデル (XML/DWG)",
      bgGradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-cyan-200/50",
      image: "/images/case-doko.png",
    },
    {
      title: "護岸・水路",
      desc: "河川改修や排水計画に伴うブロック張工・矢板工などの護岸および水路構造物の3D化。現況流路や周囲傾斜との整合性を確実に検証できます。",
      duration: "最短 3営業日〜",
      output: "水路3Dモデル (DWG/DXF)",
      bgGradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
      borderColor: "border-blue-200/50",
      image: "/images/case-gogan.png",
    },
    {
      title: "擁壁(重力式・L型等)",
      desc: "道路法面や土地境界に配置する重力式擁壁やL型擁壁コンクリート構造物の3Dモデリング。複雑な折れ点や地形との摺り付けを精確に再現します。",
      duration: "最短 2営業日〜",
      output: "擁壁3Dモデル・干渉図",
      bgGradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
      borderColor: "border-teal-200/50",
      image: "/images/case-yoheki.png",
    },
    {
      title: "側溝・排水構造物",
      desc: "道路に付随する側溝、集水桝、管渠などの排水インフラ系統を一連の三次元モデルとして構築。流末までの排水勾配の可視化に貢献します。",
      duration: "最短 2営業日〜",
      output: "排水網3Dモデル (XML/DWG)",
      bgGradient: "from-sky-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-sky-200/50",
      image: "/images/case-sokkou.png",
    },
    {
      title: "函渠・ボックスカルバート",
      desc: "道路や水路を横断するRCボックスカルバートの3Dモデリング。内部配筋モデルとの取り合い調整や、土被り土圧の影響範囲のシミュレーションに最適です。",
      duration: "最短 4営業日〜",
      output: "ボックス3Dモデル・配筋連動",
      bgGradient: "from-indigo-500/20 via-teal-500/10 to-transparent",
      borderColor: "border-indigo-200/50",
      image: "/images/case-box.png",
    },
    {
      title: "橋台・橋脚(単体)",
      desc: "橋梁の下部工を支持するコンクリート橋台および橋脚の精密3Dモデル。複雑なハンチ形状やフーチング部、杭基礎との取り合いを完全に可視化します。",
      duration: "最短 4営業日〜",
      output: "橋台・橋脚単体3Dモデル",
      bgGradient: "from-cyan-500/20 via-indigo-500/10 to-transparent",
      borderColor: "border-cyan-200/50",
      image: "/images/case-kyoudai.png",
    },
    {
      title: "橋梁(上下部工一式)",
      desc: "主桁・床版の上部工から、橋台・橋脚・杭基礎の下部工まで含む、橋梁全体を一連の3Dモデルとして統合構築。全体計画のアライメント整合性を確認できます。",
      duration: "最短 6営業日〜",
      output: "橋梁統合3Dモデル (IFC/DWG)",
      bgGradient: "from-blue-500/20 via-teal-500/10 to-transparent",
      borderColor: "border-blue-200/50",
      image: "/images/case-kyouryou.png",
    },
    {
      title: "トンネル",
      desc: "NATM工法等のトンネル掘削・吹付けコンクリート・ロックボルト・覆工モデルの構築。地質レイヤーとの重ね合わせや施工手順の可視化が可能です。",
      duration: "最短 5営業日〜",
      output: "トンネル3D施工モデル",
      bgGradient: "from-teal-500/20 via-indigo-500/10 to-transparent",
      borderColor: "border-teal-200/50",
      image: "/images/case-tunnel.png",
    },
    {
      title: "ダム",
      desc: "重力式コンクリートダムやロックフィルダム本体、および洪水吐や監査廊など複雑な内部・外部付帯構造物を統合した大規模3Dモデリングを提供します。",
      duration: "最短 7営業日〜",
      output: "ダム統合3Dモデル (IFC)",
      bgGradient: "from-sky-500/20 via-teal-500/10 to-transparent",
      borderColor: "border-sky-200/50",
      image: "/images/case-dam.png",
    },
    {
      title: "樋門・樋管",
      desc: "河川堤防を横断する樋門・樋管本体およびゲート設備、門柱部の3D化。堤体土工モデルとの境界面（摺り付け）の三次元的整合性を精確にチェックします。",
      duration: "最短 4営業日〜",
      output: "樋門3Dモデル・整合図面",
      bgGradient: "from-indigo-500/20 via-blue-500/10 to-transparent",
      borderColor: "border-indigo-200/50",
      image: "/images/case-himon.png",
    },
    {
      title: "堤防",
      desc: "河川や海岸における築堤盛土の3Dモデリング。河川計画線に沿った正確な天端・小段・法面形状を再現し、周辺現況地形とのなめらかな統合を実現します。",
      duration: "最短 3営業日〜",
      output: "堤防3D土工モデル (XML)",
      bgGradient: "from-cyan-500/20 via-teal-500/10 to-transparent",
      borderColor: "border-cyan-200/50",
      image: "/images/case-teibou.png",
    },
    {
      title: "砂防堰堤",
      desc: "重力式コンクリート砂防堰堤や透過型スリット堰堤、水叩き部および渓流地形との摺り付け部の3D化。現地形状にぴったりとフィットするモデリングを行います。",
      duration: "最短 4営業日〜",
      output: "砂防3Dモデル (IFC/DWG)",
      bgGradient: "from-blue-500/20 via-sky-500/10 to-transparent",
      borderColor: "border-blue-200/50",
      image: "/images/case-sabo.png",
    },
    {
      title: "舗装構造",
      desc: "表層、基層、路盤各層に分かれたマルチレイヤー（多層）舗装3Dモデリング。ICT舗装用MC・MG（マシンコントロール・ガイダンス）データ作成に対応します。",
      duration: "最短 2営業日〜",
      output: "多層舗装3Dモデル (XML/DWG)",
      bgGradient: "from-teal-500/20 via-sky-500/10 to-transparent",
      borderColor: "border-teal-200/50",
      image: "/images/case-hosou.png",
    },
    {
      title: "仮設構造物",
      desc: "工事用道路、仮橋、仮留め工（親杭横矢板・シートパイル）、支保工や大型施工重機の3Dレイアウト。施工安全シミュレーションやヤード計画に威力を発揮します。",
      duration: "最短 3営業日〜",
      output: "仮設3Dレイアウト・配置図",
      bgGradient: "from-sky-500/20 via-indigo-500/10 to-transparent",
      borderColor: "border-sky-200/50",
      image: "/images/case-kasetsu.png",
    },
  ];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let intervalId: number;

    const startAutoPlay = () => {
      intervalId = window.setInterval(() => {
        const { scrollLeft, scrollWidth, clientWidth } = container;
        
        // カードの幅を動的に取得（レスポンシブ対応）
        const firstCard = container.querySelector(":scope > div") as HTMLElement;
        const cardWidth = firstCard ? firstCard.offsetWidth : 420;
        const gap = 32; // gap-8 (32px)
        const step = cardWidth + gap;

        // 最後までスクロールしたら最初に戻る
        if (scrollLeft + clientWidth >= scrollWidth - 40) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          // scrollByでカード1枚分を右に進める
          container.scrollBy({ left: step, behavior: "smooth" });
        }
      }, 3500);
    };

    startAutoPlay();

    // マウスホバーやスマホタッチ時には自動スクロールを一時停止
    const handleMouseEnter = () => window.clearInterval(intervalId);
    const handleMouseLeave = () => {
      window.clearInterval(intervalId); // 二重起動防止
      startAutoPlay();
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("touchstart", handleMouseEnter, { passive: true });
    container.addEventListener("touchend", handleMouseLeave, { passive: true });

    return () => {
      window.clearInterval(intervalId);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("touchstart", handleMouseEnter);
      container.removeEventListener("touchend", handleMouseLeave);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    
    const firstCard = container.querySelector(":scope > div") as HTMLElement;
    const cardWidth = firstCard ? firstCard.offsetWidth : 420;
    const gap = 32; // gap-8
    const step = cardWidth + gap;
    
    if (direction === "left") {
      container.scrollBy({ left: -step, behavior: "smooth" });
    } else {
      container.scrollBy({ left: step, behavior: "smooth" });
    }
  };

  return (
    <section id="modeling-examples" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header - Matches SoftwareSection Style */}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            モデリング<span className="text-primary">事例</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
          
          {/* Carousel Control Buttons (Desktop) */}
          <div className="absolute right-0 bottom-0 hidden md:flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-slate-200 hover:border-primary text-slate-600 hover:text-primary bg-white hover:bg-slate-50 flex items-center justify-center shadow-sm active:scale-95 transition-all"
              aria-label="左にスクロール"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-slate-200 hover:border-primary text-slate-600 hover:text-primary bg-white hover:bg-slate-50 flex items-center justify-center shadow-sm active:scale-95 transition-all"
              aria-label="右にスクロール"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Scroll Container (横にペラペラ動くスライダー) */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-10 pt-4 px-2 -mx-2 select-none"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0, #000 60px, #000 calc(100% - 60px), transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0, #000 60px, #000 calc(100% - 60px), transparent 100%)",
          }}
        >
          {examples.map((ex, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="snap-center shrink-0 w-[85vw] md:w-[65vw] max-w-[740px] rounded-[2rem] bg-gradient-to-br from-[#f0fdff] to-white border-2 border-[#b2ebf2]/60 hover:border-primary shadow-xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group hover:shadow-[0_15px_35px_rgba(0,180,216,0.1)]"
            >
              {/* Decorative background grid and gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${ex.bgGradient} opacity-30 z-0 pointer-events-none`} />
              
              <div className="relative z-10">
                {/* 3Dモデル画面 */}
                <div className="w-full h-[260px] sm:h-[320px] md:h-[400px] rounded-[1.4rem] bg-slate-900 overflow-hidden mb-6 relative border border-slate-800 group-hover:border-primary/50 transition-all duration-300">
                  {ex.image ? (
                    <>
                      <Image
                        src={ex.image}
                        alt={`${ex.title}の3Dモデル事例`}
                        fill
                        sizes="(max-width: 768px) 85vw, (max-width: 1024px) 65vw, 740px"
                        unoptimized
                        className="object-contain object-center p-2 md:p-3 transition-transform duration-700 group-hover:scale-[1.02]"
                        priority={index === 0}
                      />

                      {/* 下部グラデーション（タイトル可読性用・控えめ） */}
                      <div className="absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />

                      <div className="absolute bottom-5 left-5 z-20 md:bottom-6 md:left-6">
                        <span className="text-lg md:text-2xl lg:text-3xl font-black text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]">
                          {ex.title}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Subtle Grid Pattern overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:12px_12px] opacity-40" />

                      {/* Visual 3D Ring/Sphere Effect via CSS */}
                      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20 animate-[spin_12s_linear_infinite] md:h-48 md:w-48" />
                      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-t-2 border-primary/60 animate-[spin_8s_linear_infinite]" style={{ transform: "translate(-50%, -50%) rotateX(60deg) rotateY(20deg)" }} />
                      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-b-2 border-primary/40 animate-[spin_10s_linear_infinite]" style={{ transform: "translate(-50%, -50%) rotateX(30deg) rotateY(-40deg)" }} />

                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/20 p-4">
                        <span className="px-4 text-center text-sm font-black text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)] md:text-2xl lg:text-3xl">
                          {ex.title}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Text section - highly optimized, compact (approx 20% height) */}
                <p className="mt-4 text-slate-600 text-[11px] md:text-[13px] leading-[1.8] mb-6 max-w-4xl font-medium">
                  {ex.desc}
                </p>
              </div>

              {/* Specs Row - Elegant, single-line look */}
              <div className="border-t border-[#b2ebf2]/40 pt-4 mt-auto flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-[10px] md:text-xs text-slate-500 font-semibold relative z-10">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-[#00b4d8] shrink-0" />
                  <span>対応目安: </span>
                  <span className="font-bold text-slate-700">{ex.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileDown size={14} className="text-[#00b4d8] shrink-0" />
                  <span>成果物: </span>
                  <span className="font-bold text-slate-700">{ex.output}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Swipe Hint (Mobile) */}
        <div className="mt-4 text-center md:hidden">
          <p className="text-xs text-slate-400 font-medium animate-pulse flex items-center justify-center gap-2">
            ← 左右にスワイプして14の事例を見る →
          </p>
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center bg-[#f0fdff]/60 border border-[#b2ebf2]/40 rounded-2xl p-6 shadow-sm">
          <p className="text-xs md:text-sm text-slate-600 font-bold leading-relaxed">
            ※ 上記の全14項目において、高品質なBIM/CIMモデリングを提供いたします。<br className="hidden md:block" />
            現場代理人経験のある当社の技術者が柔軟に対応いたします。まずはお気軽にご相談ください。
          </p>
        </div>
      </div>
    </section>
  );
}
