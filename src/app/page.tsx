"use client";

import { useMemo, useState } from "react";

type ComposerMode = {
  id: string;
  label: string;
  detail: string;
  icon: string;
};

type Framework = {
  id: string;
  title: string;
  description: string;
  tone: string;
};

type Topic = {
  id: string;
  title: string;
  snippet: string;
  time: string;
};

type Insight = {
  label: string;
  value: string;
};

const composerModes: ComposerMode[] = [
  { id: "write", label: "書く", detail: "白紙から静かに書き始める", icon: "✍" },
  { id: "prompt", label: "質問", detail: "問いに沿って思考を深める", icon: "◎" },
  { id: "speak", label: "話す", detail: "音声メモから振り返る", icon: "◉" },
];

const frameworks: Framework[] = [
  {
    id: "first-principles",
    title: "第一原理",
    description: "思い込みをほどいて、事実と前提を分けながら考える。",
    tone: "分析的",
  },
  {
    id: "stoic",
    title: "ストア派ノート",
    description: "自分で変えられることと、反応しかできないことを分ける。",
    tone: "静けさ",
  },
  {
    id: "mental-models",
    title: "メンタルモデル",
    description: "同じテーマを複数の視点から見直して判断する。",
    tone: "戦略的",
  },
];

const recentTopics: Topic[] = [
  {
    id: "1",
    title: "深く集中できる時間をどう増やすか",
    snippet: "曖昧なタスクより、具体的な問いから始めた日に集中が続いていた。",
    time: "今日",
  },
  {
    id: "2",
    title: "会話が続く午後に判断が鈍る理由",
    snippet: "対話が重なるほど、考えるより反応する時間が増えていた。",
    time: "昨日",
  },
  {
    id: "3",
    title: "自分が誇らしく感じる仕事の条件",
    snippet: "速さだけでなく、考えを統合して形にできた日に満足度が高い。",
    time: "2日前",
  },
];

const initialEntry = `今日を意味ある一日にしたものは何だったか。

いちばん良かったのは、朝の90分を「片付ける仕事」ではなく「解くべき問い」から始められたこと。余計な切り替えが減って、判断も落ち着いていた。

一方で午後は会話が多く、考える前に反応してしまう場面が増えた。大事な判断は午前に寄せて、午後は共有や相談に回したほうが良さそうだ。`;

function getInsights(entry: string): Insight[] {
  const words = entry.trim().length;
  const clarity = entry.match(/問い|判断|解く|良さそう/gi)?.length ?? 0;
  const emotional = entry.match(/良かった|落ち着い|意味|誇らし/gi)?.length ?? 0;

  return [
    { label: "記録量", value: `${words}字` },
    { label: "明瞭さ", value: clarity >= 2 ? "高い" : "育ち中" },
    { label: "気分", value: emotional >= 2 ? "安定" : "ゆらぎ" },
  ];
}

function getSummary(entry: string) {
  const parts = entry.split("\n").map((part) => part.trim()).filter(Boolean);
  return {
    title: parts[0] ?? "書き始めると要約が表示されます。",
    body:
      parts[1]?.length && parts[1].length > 82
        ? `${parts[1].slice(0, 82)}...`
        : (parts[1] ?? "ここに振り返りの要点が表示されます。"),
  };
}

export default function HomePage() {
  const [activeMode, setActiveMode] = useState<string>("write");
  const [activeFramework, setActiveFramework] = useState<string>("first-principles");
  const [entry, setEntry] = useState(initialEntry);

  const insights = useMemo(() => getInsights(entry), [entry]);
  const summary = useMemo(() => getSummary(entry), [entry]);

  return (
    <main className="app-scene">
      <section className="device-frame">
        <div className="device-notch" />

        <div className="phone-screen">
          <header className="app-header">
            <div className="status-row">
              <span>9:41</span>
              <div className="status-icons">
                <span>◐</span>
                <span>◒</span>
                <span>100%</span>
              </div>
            </div>

            <div className="topbar-card">
              <div>
                <span className="micro-label">オーレンジャーナル</span>
                <h1>こんばんは、Takuma</h1>
              </div>
              <button type="button" className="ghost-avatar">
                T
              </button>
            </div>
          </header>

          <div className="content-scroll">
            <section className="streak-card">
              <div>
                <span className="micro-label">連続記録</span>
                <strong>14日</strong>
                <p>あと3日で、今月の振り返りレポートが解放されます。</p>
              </div>
              <div className="streak-ring">
                <span>92%</span>
              </div>
            </section>

            <section className="stack-card">
              <div className="section-head">
                <div>
                  <span className="micro-label">はじめる</span>
                  <h2>今日の記録方法</h2>
                </div>
              </div>

              <div className="mode-grid">
                {composerModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    className={`mode-card ${mode.id === activeMode ? "active" : ""}`}
                    onClick={() => setActiveMode(mode.id)}
                  >
                    <span className="mode-icon">{mode.icon}</span>
                    <strong>{mode.label}</strong>
                    <span>{mode.detail}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="stack-card">
              <div className="section-head">
                <div>
                  <span className="micro-label">フレームワーク</span>
                  <h2>お気に入り</h2>
                </div>
                <button type="button" className="text-button">
                  すべて見る
                </button>
              </div>

              <div className="framework-list">
                {frameworks.map((framework) => (
                  <button
                    key={framework.id}
                    type="button"
                    className={`framework-card ${framework.id === activeFramework ? "active" : ""}`}
                    onClick={() => setActiveFramework(framework.id)}
                  >
                    <div className="framework-meta">
                      <span>{framework.tone}</span>
                      <strong>{framework.title}</strong>
                    </div>
                    <p>{framework.description}</p>
                  </button>
                ))}
              </div>
            </section>

            <section className="stack-card">
              <div className="section-head">
                <div>
                  <span className="micro-label">エディタ</span>
                  <h2>今日の記録</h2>
                </div>
                <span className="save-pill">自動保存</span>
              </div>

              <div className="prompt-banner">
                <span className="micro-label">今日の問い</span>
                <strong>今日を意味ある一日にしたものは何だったか。</strong>
              </div>

              <textarea
                className="mobile-editor"
                value={entry}
                onChange={(event) => setEntry(event.target.value)}
                spellCheck={false}
              />

              <button type="button" className="primary-button">
                AIで気づきを出す
              </button>
            </section>

            <section className="stack-card">
              <div className="section-head">
                <div>
                  <span className="micro-label">インサイト</span>
                  <h2>振り返りの要約</h2>
                </div>
              </div>

              <div className="insight-row">
                {insights.map((insight) => (
                  <div key={insight.label} className="metric-chip">
                    <span>{insight.label}</span>
                    <strong>{insight.value}</strong>
                  </div>
                ))}
              </div>

              <article className="summary-panel">
                <span className="micro-label">AI要約</span>
                <strong>{summary.title}</strong>
                <p>{summary.body}</p>
              </article>

              <article className="summary-panel soft">
                <span className="micro-label">コーチ提案</span>
                <strong>考える仕事は午前、反応する仕事は午後に寄せる。</strong>
                <p>最初にひとつ問いを置いてから一日を始めると、集中が再現しやすくなります。</p>
              </article>
            </section>

            <section className="stack-card">
              <div className="section-head">
                <div>
                  <span className="micro-label">最近の記録</span>
                  <h2>繰り返し現れるテーマ</h2>
                </div>
              </div>

              <div className="topic-list">
                {recentTopics.map((topic) => (
                  <article key={topic.id} className="topic-card">
                    <div className="topic-head">
                      <strong>{topic.title}</strong>
                      <span>{topic.time}</span>
                    </div>
                    <p>{topic.snippet}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <nav className="tabbar">
            <button type="button" className="tab-item active">
              <span>◉</span>
              <strong>ホーム</strong>
            </button>
            <button type="button" className="tab-item">
              <span>◎</span>
              <strong>記録</strong>
            </button>
            <button type="button" className="tab-item">
              <span>◌</span>
              <strong>分析</strong>
            </button>
            <button type="button" className="tab-item">
              <span>◍</span>
              <strong>設定</strong>
            </button>
          </nav>
        </div>
      </section>
    </main>
  );
}
