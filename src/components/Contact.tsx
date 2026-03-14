"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", budget: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ここに実際の送信ロジックを追加（Resend / Formspree等）
    setSent(true);
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl glass text-white placeholder-white/30 text-base focus:outline-none focus:border-indigo-500/60 border border-transparent transition-colors";

  return (
    <section id="contact" className="py-32 section-divider">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">Contact</p>
          <h2 className="text-4xl font-bold text-white">お問い合わせ</h2>
          <p className="text-white/55 mt-4 text-base">まずはお気軽にご相談ください。通常1〜2営業日以内にご返信します。</p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            {[
              { icon: "💬", title: "無料相談あり", desc: "要件整理から一緒に行います" },
              { icon: "⚡", title: "最短1日で返信", desc: "お急ぎの案件も対応可能" },
              { icon: "🔒", title: "NDA対応可", desc: "秘密保持契約も締結できます" },
              { icon: "🌏", title: "フルリモート対応", desc: "全国・海外からのご依頼歓迎" },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="text-2xl">{item.icon}</div>
                <div>
                  <div className="text-white font-medium text-sm">{item.title}</div>
                  <div className="text-white/40 text-xs mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <div className="glass rounded-xl px-4 py-3 mb-5 flex items-start gap-2">
              <span className="text-base">💡</span>
              <p className="text-sm text-white/65 leading-relaxed">
                数千円程度のちょっとした修正から、喜んでお引き受けします。
                金額や内容が決まっていなくても大丈夫です。まずはお気軽にどうぞ。
              </p>
            </div>
            {sent ? (
              <div className="glass rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-semibold text-white mb-2">送信完了！</h3>
                <p className="text-white/50 text-sm">お問い合わせありがとうございます。<br />1〜2営業日以内にご返信します。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">お名前 *</label>
                    <input
                      required
                      type="text"
                      placeholder="山田 太郎"
                      className={inputClass}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 mb-1.5 block">メールアドレス *</label>
                    <input
                      required
                      type="email"
                      placeholder="example@mail.com"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">ご予算感</label>
                  <select
                    className={inputClass + " bg-transparent appearance-none cursor-pointer"}
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  >
                    <option value="" className="bg-gray-900">未定 / まだわからない</option>
                    <option value="〜5千" className="bg-gray-900">5,000円以内（テキスト修正など）</option>
                    <option value="5千〜1万" className="bg-gray-900">5,000円〜1万円（パーツ作成・微調整）</option>
                    <option value="1〜3万" className="bg-gray-900">1万円〜3万円（1ページ制作など）</option>
                    <option value="3万〜" className="bg-gray-900">3万円〜（要相談）</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/40 mb-1.5 block">ご依頼内容 *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="どんなサイト・アプリを作りたいか、できるだけ詳しく教えてください。"
                    className={inputClass + " resize-none"}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold text-base transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25"
                >
                  送信する
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
