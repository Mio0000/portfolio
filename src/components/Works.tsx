const works = [
  {
    title: "このポートフォリオサイト",
    description:
      "「等身大の自分を正直に見せる」をコンセプトに制作した自己紹介サイト。架空の実績を並べる誘惑に抗い、現時点でできることを丁寧に言語化しました。",
    background:
      "制作パートナーを探している方が最初に見るのがポートフォリオ。だからこそ「誇張なし・正直ベース」で信頼を作ることを優先しました。",
    point:
      "AIツール（Claude Code）で生成したコードを自分の目で1行ずつ確認しながら実装。「AIに書いてもらったものをそのまま使う」ではなく、コードの妥当性を検証した上で納品するスタイルを体現しています。",
    tags: ["HTML/CSS", "Next.js", "AI支援＋コード精査"],
    gradient: "from-indigo-500/20 to-violet-500/20",
    icon: "🌐",
    result: "AIコード精査しながら約1時間で完成",
    github: "https://github.com/mio0000/portfolio",
  },
  {
    title: "Case Converter — 既存コードの軽量化改善",
    description:
      "ツール系サイトでよくある「重い・遅い・余計な機能だらけ」という問題を解消するため、既存の仕組みをゼロから読み解き、必要な機能だけを残して作り直しました。",
    background:
      "「サイトが重くてスマホで表示が遅い」「使わない機能が多くて管理が大変」という悩みを持つ方への改善提案をイメージして制作。外部ライブラリへの依存を徹底的に排除することを目標にしました。",
    point:
      "既存コードを精査→不要な依存を特定→バニラJSで書き直し、という改善フローを実践。結果としてファイルサイズを約2KBまで削減。この「読み解いて・削いで・速くする」プロセスは、クライアントサイトの改修・最適化でも同様に活用しています。",
    tags: ["HTML", "CSS", "Vanilla JS", "軽量化・最適化"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    icon: "⚡",
    result: "既存コードを読み解き2KBまで軽量化",
    github: "https://github.com/mio0000/CaseConverter",
  },
  {
    title: "AussiePayTracker — 給与明細の自動解析ツール",
    description:
      "オーストラリアの給与明細（PDF・画像）をアップロードするだけで、総支給・税額・スーパー・手取りなどを自動で読み取り、わかりやすく表示するWebアプリ。",
    background:
      "オーストラリアのホスピタリティ業界で働く日本人が、複雑な英語の給与明細を毎回手で確認している手間をなくしたいというニーズから制作。PDFと画像の両方に対応する必要がありました。",
    point:
      "PDFはpdfplumberで直接テキスト抽出、画像はTesseract OCRで文字認識と、フォーマットに応じて処理を切り替える設計にしました。Silk Hospitality・Dayforce・MYOB等、複数の給与システムに対応するため、ラベルパターンのマッチングロジックを丁寧に実装しています。",
    tags: ["Python", "pdfplumber", "OCR", "Flask", "Web UI"],
    gradient: "from-amber-500/20 to-orange-500/20",
    icon: "🦘",
    result: "複数の給与フォーマットに対応・自己利用ツール",
    github: "https://github.com/mio0000/AussiePayTracker",
  },
  {
    title: "学習用：フォーム実装サンプル",
    description:
      "お問い合わせフォームの「入力→バリデーション→送信→完了表示」という一連の流れを自力で実装したサンプル。フォーム不具合の改修依頼に対応するための基礎として制作。",
    background:
      "「フォームから問い合わせが届かない」「送信ボタンが反応しない」といったご相談に対応できるよう、フォームの仕組みを内側から理解することを目的にしました。",
    point:
      "必須チェック・形式チェック（メールアドレス等）・送信後の状態管理を実装。「なぜ動かないのか」をコードレベルで追える土台ができました。",
    tags: ["HTML", "JavaScript", "フォーム実装"],
    gradient: "from-blue-500/20 to-cyan-500/20",
    icon: "📬",
    result: "フォーム不具合の改修対応力を習得",
    github: null,
  },
];

export default function Works() {
  return (
    <section id="works" className="py-32 section-divider">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">Works</p>
          <h2 className="text-4xl font-bold text-white">制作・改善実績</h2>
          <p className="text-white/55 mt-4 text-base">
            現時点での実績を正直に掲載しています
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {works.map((work, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-7 transition-all duration-300 flex flex-col hover:border-indigo-500/30 group hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${work.gradient} flex items-center justify-center text-xl flex-shrink-0`}>
                  {work.icon}
                </div>
                <h3 className="font-bold text-white text-base leading-snug group-hover:text-gradient transition-all pt-1">
                  {work.title}
                </h3>
              </div>

              <p className="text-sm text-white/60 leading-relaxed mb-5">{work.description}</p>

              <div className="space-y-3 mb-5">
                <div className="glass rounded-xl p-3.5">
                  <p className="text-xs text-indigo-300 font-semibold mb-1">📖 背景・目的</p>
                  <p className="text-xs text-white/55 leading-relaxed">{work.background}</p>
                </div>
                <div className="glass rounded-xl p-3.5">
                  <p className="text-xs text-violet-300 font-semibold mb-1">🔍 取り組んだこと</p>
                  <p className="text-xs text-white/55 leading-relaxed">{work.point}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {work.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/50">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400 text-xs">📌</span>
                  <span className="text-xs text-indigo-300 font-medium">{work.result}</span>
                </div>
                {work.github && (
                  <a
                    href={work.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-medium transition-all duration-200"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    コードを見る
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 glass rounded-2xl p-7 max-w-2xl mx-auto text-center">
          <p className="text-white font-semibold mb-2">📣 どんな小さなご相談でも歓迎です</p>
          <p className="text-white/55 text-sm leading-relaxed">
            0からの制作はもちろん、今あるサイトの文字修正・崩れの補正・フォームの設置まで、
            喜んでお引き受けします。「こんなこと頼んでいいのかな？」という遠慮は不要です。
          </p>
        </div>
      </div>
    </section>
  );
}
