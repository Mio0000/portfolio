export default function About() {
  return (
    <section id="about" className="py-32 section-divider">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Avatar side */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-3xl glass flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-violet-600/20" />
                <span className="text-8xl relative z-10">🤝</span>
              </div>
              <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3">
                <div className="text-white/40 text-xs">対応エリア</div>
                <div className="font-bold text-white text-base">全国リモート</div>
              </div>
              <div className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-3">
                <div className="text-white/40 text-xs">スタイル</div>
                <div className="font-bold text-indigo-300 text-sm">丁寧 × 爆速</div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">About Me</p>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              コードを読み解く正確さと<br />スピードを両立した<br />
              <span className="text-gradient">Web制作パートナー</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-5">
              「Web担当がいない」「修正を頼める人がいない」という中小企業・個人店の方の
              <strong className="text-white font-medium">外部のWeb担当</strong>として動きます。
              テキスト差し替えや崩れ修正といった小さな作業から、
              新規サイト制作まで、窓口をひとつにまとめてお任せいただけます。
            </p>
            <p className="text-white/60 leading-relaxed mb-6">
              AIツールも積極的に活用していますが、
              <strong className="text-white font-medium">生成されたコードの妥当性は必ず自分の目で精査</strong>してから納品します。
              「AIに丸投げ」ではなく、コードを1行ずつ読み解く正確さとスピードの両立が自分の強みです。
            </p>

            <div className="glass rounded-xl p-4 mb-7 border-l-2 border-indigo-500">
              <p className="text-indigo-300 text-sm font-medium">💬 小さな修正こそ、すぐ対応します</p>
              <p className="text-white/50 text-xs mt-1 leading-relaxed">
                「こんな小さなこと…」という遠慮は不要です。
                小規模な修正ほど迅速に対応できるのが強みです。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["わかりやすい説明", "コード品質の担保", "修正対応あり", "継続サポート可"].map((tag) => (
                <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-medium glass text-indigo-300">
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
