"use client";

import { motion } from "framer-motion";
import { MapPin, Info } from "lucide-react";
import Image from "next/image";

export default function AreaSection() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6">
            対応<span className="text-primary">エリア</span>
          </h2>
          <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h3 className="text-2xl md:text-4xl font-black text-black mb-6 leading-tight">
              石川・富山・福井・新潟<br />
              北陸4県を完全サポート。
            </h3>
            <p className="text-black font-medium text-lg leading-relaxed mb-8 opacity-90">
              北陸4県（石川・富山・福井・新潟）のBIM/CIMモデリングを地域密着型で柔軟にサポートいたします。<br />
              地元ならではのスピード感と、現場のニーズに寄り添ったきめ細やかな対応をお約束します。
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-black text-sm">北陸4県 対応エリア</h4>
                  <p className="text-black font-bold text-sm">石川県 / 富山県 / 福井県 / 新潟県</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-primary">
                  <Info size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-black text-sm">その他エリア</h4>
                  <p className="text-black font-bold text-sm">全国対応（リモート・オンラインにて柔軟に対応）</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative">
            <div className="relative w-full max-w-lg ml-auto aspect-square rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
              {/* Hokuriku Map Image */}
              <Image 
                src="/hokuriku-map.png"
                alt="北陸4県エリアマップ"
                fill
                className="object-cover transition-all duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
