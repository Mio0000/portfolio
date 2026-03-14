const plans = [
  {
    name: "ライト",
    price: "¥50,000〜",
    desc: "シンプルな情報発信サイト・LP",
    features: [
      "1〜3ページ構成",
      "レスポンシブ対応",
      "お問い合わせフォーム",
      "基本SEO設定",
      "Vercel/Netlify デプロイ",
    ],
    cta: "このプランで相談",
    highlighted: false,
    badge: null,
  },
  {
    name: "スタンダード",
    price: "¥100,000〜",
    desc: "コーポレート・サービスサイト",
    features: [
      "5〜10ページ構成",
      "CMS連携 (Microcms等)",
      "アニメーション実装",
      "GA4 / SEO対策",
      "公開後1ヶ月サポート",
      "修正3回まで無料",
    ],
    cta: "最もおすすめ！",
    highlighted: true,
    badge: "人気No.1",
  },
  {
    name: "プレミアム",
    price: "¥200,000〜",
    desc: "Webアプリ・高機能サイト",
    features: [
      "フルスタック開発",
      "DB設計・API開発",
      "認証・決済機能",
      "管理画面付き",
      "3ヶ月保守サポート",
      "仕様変更対応可",
    ],
    cta: "詳細を相談する",
    highlighted: false,
    badge: null,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 section-divider">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">Pricing</p>
          <h2 className="text-4xl font-bold text-white">料金プラン</h2>
          <p className="text-white/40 mt-4">ご予算・ご要件に合わせて柔軟に対応します</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-indigo-600/10 border border-indigo-500/40 scale-105 shadow-xl shadow-indigo-500/10"
                  : "glass hover:-translate-y-1"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className="text-white/40 text-sm mb-4">{plan.desc}</p>
                <div className="text-3xl font-bold text-gradient">{plan.price}</div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/60">
                    <svg className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white"
                    : "glass text-white/70 hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">
          ※ 価格は目安です。要件によって変動します。まずはお気軽にご相談ください。
        </p>
      </div>
    </section>
  );
}
