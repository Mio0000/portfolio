const primary = [
  {
    icon: "✏️",
    title: "テキスト・画像の差し替え",
    desc: "営業時間、メニュー、スタッフ写真など。既存サイトのコードを読み解き、該当箇所だけ正確に書き換えます。",
  },
  {
    icon: "📱",
    title: "スマホ表示の崩れ修正",
    desc: "「PCでは正常なのにスマホで崩れる」を解消。CSSを1行ずつ精査し、他の表示を壊さず直します。",
  },
  {
    icon: "📬",
    title: "お問い合わせフォームの設置・不具合改修",
    desc: "フォームが届かない、スパムが来るなどの不具合対応も含め、設置から動作確認まで対応します。",
  },
];

const secondary = [
  {
    icon: "🎨",
    title: "デザイン・レイアウト調整",
    desc: "色・余白・文字サイズなど見た目の微調整。既存デザインを崩さず改善します。",
    level: "対応可",
  },
  {
    icon: "🌐",
    title: "新規LP・コーポレートサイト制作",
    desc: "ゼロからのサイト制作。まずどんなサイトにしたいかをヒアリングするところから始めます。",
    level: "対応可",
  },
  {
    icon: "📊",
    title: "Googleアナリティクス導入",
    desc: "アクセス解析ツールの設置と、見方の説明まで対応します。",
    level: "対応可",
  },
  {
    icon: "⚛️",
    title: "React / Next.js での開発",
    desc: "高度なWebアプリが必要な場合も対応できます。まずはご相談ください。",
    level: "相談ください",
  },
  {
    icon: "🗄️",
    title: "データベース・バックエンド",
    desc: "フォームのデータ保存、会員管理など。規模によって対応可否をお伝えします。",
    level: "相談ください",
  },
  {
    icon: "🛒",
    title: "EC・オンラインショップ連携",
    desc: "BASE・STORESなどのカスタマイズや埋め込みに対応します。",
    level: "学習中",
  },
];

const levelColor: Record<string, string> = {
  "対応可": "text-blue-400",
  "相談ください": "text-amber-400",
  "学習中": "text-amber-400",
};

export default function Skills() {
  return (
    <section id="skills" className="py-32 section-divider">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">Services</p>
          <h2 className="text-4xl font-bold text-white">対応できること</h2>
          <p className="text-white/55 mt-4 text-base">
            「こんな小さなこと…」と思わずお気軽にご相談ください
          </p>
        </div>

        {/* Primary — most confident */}
        <div className="mb-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">得意・積極受付中</span>
            <div className="flex-1 h-px bg-emerald-400/20" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {primary.map((s) => (
              <div key={s.title} className="rounded-2xl p-5 border border-emerald-500/25 bg-emerald-500/5 hover:-translate-y-1 transition-all duration-200">
                <div className="text-2xl mb-3">{s.icon}</div>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{s.title}</h3>
                <p className="text-xs text-white/55 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Speed badge */}
        <div className="glass rounded-xl px-5 py-3 flex items-center gap-3 mb-10 max-w-lg">
          <span className="text-xl">⚡</span>
          <p className="text-sm text-white/70">
            <strong className="text-white">小規模な修正なら最短当日〜翌日対応。</strong>
            お急ぎの場合もまずはご連絡ください。
          </p>
        </div>

        {/* Secondary */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-bold text-white/30 tracking-widest uppercase">その他の対応範囲</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {secondary.map((s) => (
              <div key={s.title} className="glass rounded-2xl p-5 hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{s.icon}</span>
                    <h3 className="text-sm font-semibold text-white leading-snug">{s.title}</h3>
                  </div>
                  <span className={`text-xs flex-shrink-0 font-medium ${levelColor[s.level]}`}>{s.level}</span>
                </div>
                <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
