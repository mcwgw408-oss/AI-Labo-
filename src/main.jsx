import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Beaker,
  BookOpenText,
  Boxes,
  CalendarDays,
  ClipboardList,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import './styles.css';

const STORAGE_KEY = 'ai-koso-labo-v1';

const initialData = {
  notes: [
    {
      id: crypto.randomUUID(),
      title: 'AIで日常の思考整理をラクにするnote',
      summary: '読者がすぐ試せるプロンプト例と、使う前後の変化をセットで書く。',
      status: '構想中',
      priority: '高',
      tags: 'note, 仕事術',
      createdAt: new Date().toISOString(),
    },
  ],
  apps: [
    {
      id: crypto.randomUUID(),
      title: 'AI習慣トラッカー',
      summary: '毎日のAI活用を記録し、週ごとに改善アイデアを出す小さなアプリ。',
      status: '作りたい',
      priority: '中',
      tags: 'React, localStorage',
      createdAt: new Date().toISOString(),
    },
  ],
  logs: [
    {
      id: crypto.randomUUID(),
      title: '記事構成の壁打ち実験',
      summary: '同じテーマで3種類の構成案を出して、読者像ごとの差分を比較した。',
      status: '記録済み',
      priority: '低',
      tags: 'プロンプト, note',
      createdAt: new Date().toISOString(),
    },
  ],
};

const tabs = [
  {
    key: 'notes',
    label: 'note案',
    icon: BookOpenText,
    accent: '#15935d',
    titlePlaceholder: '例：AI初心者が最初に作るべき3つの仕組み',
    bodyLabel: '記事の切り口・読者像・見出しメモ',
  },
  {
    key: 'apps',
    label: '作りたいもの',
    icon: Boxes,
    accent: '#0f8a7a',
    titlePlaceholder: '例：プロンプト比較メモアプリ',
    bodyLabel: '機能・対象ユーザー・最初のMVP',
  },
  {
    key: 'logs',
    label: '実験ログ',
    icon: Beaker,
    accent: '#3f9b42',
    titlePlaceholder: '例：画像生成プロンプトの比較',
    bodyLabel: '試したこと・結果・次に変えること',
  },
];

const statuses = {
  notes: ['構想中', '下書き', '公開候補', '公開済み'],
  apps: ['作りたい', '設計中', '制作中', '完成'],
  logs: ['実験中', '記録済み', '再検証', '活用済み'],
};

const statusColors = {
  構想中: { text: '#8a5700', bg: '#fff4d6', border: '#f2c45b' },
  下書き: { text: '#1d5f99', bg: '#e3f2ff', border: '#75b8eb' },
  公開候補: { text: '#6c3fa0', bg: '#f0e8ff', border: '#b995ea' },
  公開済み: { text: '#147249', bg: '#e5f7ed', border: '#67c98d' },
  作りたい: { text: '#8a5700', bg: '#fff4d6', border: '#f2c45b' },
  設計中: { text: '#1d5f99', bg: '#e3f2ff', border: '#75b8eb' },
  制作中: { text: '#9a4d12', bg: '#fff0e1', border: '#eea96d' },
  完成: { text: '#147249', bg: '#e5f7ed', border: '#67c98d' },
  実験中: { text: '#8a5700', bg: '#fff4d6', border: '#f2c45b' },
  記録済み: { text: '#147249', bg: '#e5f7ed', border: '#67c98d' },
  再検証: { text: '#6c3fa0', bg: '#f0e8ff', border: '#b995ea' },
  活用済み: { text: '#315f61', bg: '#e0f5f3', border: '#6fc9c1' },
};

const priorities = ['高', '中', '低'];

function getStatusStyle(status) {
  const color = statusColors[status] ?? statusColors.構想中;
  return {
    '--status-text': color.text,
    '--status-bg': color.bg,
    '--status-border': color.border,
  };
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialData;
    return { ...initialData, ...JSON.parse(saved) };
  } catch {
    return initialData;
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('notes');
  const [data, setData] = useState(loadData);
  const [query, setQuery] = useState('');
  const [form, setForm] = useState({
    title: '',
    summary: '',
    status: statuses.notes[0],
    priority: '中',
    tags: '',
  });

  const active = tabs.find((tab) => tab.key === activeTab);
  const items = data[activeTab] ?? [];

  const filteredItems = useMemo(() => {
    const word = query.trim().toLowerCase();
    if (!word) return items;
    return items.filter((item) =>
      [item.title, item.summary, item.status, item.priority, item.tags]
        .join(' ')
        .toLowerCase()
        .includes(word),
    );
  }, [items, query]);

  const totalCount = tabs.reduce((sum, tab) => sum + (data[tab.key]?.length ?? 0), 0);

  function persist(nextData) {
    setData(nextData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
  }

  function selectTab(key) {
    setActiveTab(key);
    setForm({
      title: '',
      summary: '',
      status: statuses[key][0],
      priority: '中',
      tags: '',
    });
  }

  function addItem(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) return;

    const nextItem = {
      ...form,
      id: crypto.randomUUID(),
      title: form.title.trim(),
      summary: form.summary.trim(),
      tags: form.tags.trim(),
      createdAt: new Date().toISOString(),
    };

    persist({
      ...data,
      [activeTab]: [nextItem, ...items],
    });

    setForm({
      title: '',
      summary: '',
      status: statuses[activeTab][0],
      priority: '中',
      tags: '',
    });
  }

  function deleteItem(id) {
    persist({
      ...data,
      [activeTab]: items.filter((item) => item.id !== id),
    });
  }

  function updateItem(id, changes) {
    persist({
      ...data,
      [activeTab]: items.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    });
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">
            <Sparkles size={16} />
            AI ideas workspace
          </p>
          <h1>AI構想Labo</h1>
          <p className="hero-copy">
            AI関連のnote案、作りたいミニアプリ案、実験ログをひとつの場所で育てるための小さな研究ノート。
          </p>
        </div>
        <div className="stats-card" aria-label="保存件数">
          <span>保存中</span>
          <strong>{totalCount}</strong>
          <small>localStorageに自動保存</small>
        </div>
      </section>

      <section className="workspace">
        <div className="tabs" role="tablist" aria-label="管理カテゴリ">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                className={selected ? 'tab is-active' : 'tab'}
                onClick={() => selectTab(tab.key)}
                style={{ '--tab-accent': tab.accent }}
                role="tab"
                aria-selected={selected}
              >
                <Icon size={18} />
                <span>{tab.label}</span>
                <b>{data[tab.key]?.length ?? 0}</b>
              </button>
            );
          })}
        </div>

        <div className="content-grid">
          <form className="entry-form" onSubmit={addItem}>
            <div className="panel-heading">
              <div className="icon-badge" style={{ '--badge-color': active.accent }}>
                <Plus size={18} />
              </div>
              <div>
                <h2>{active.label}を追加</h2>
                <p>{active.bodyLabel}</p>
              </div>
            </div>

            <label>
              タイトル
              <input
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                placeholder={active.titlePlaceholder}
              />
            </label>

            <label>
              メモ
              <textarea
                value={form.summary}
                onChange={(event) => setForm({ ...form, summary: event.target.value })}
                placeholder="思いついた背景、具体例、次の一手を書いておく"
              />
            </label>

            <div className="field-row">
              <label>
                状態
                <select
                  value={form.status}
                  onChange={(event) => setForm({ ...form, status: event.target.value })}
                >
                  {statuses[activeTab].map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>
              <label>
                優先度
                <select
                  value={form.priority}
                  onChange={(event) => setForm({ ...form, priority: event.target.value })}
                >
                  {priorities.map((priority) => (
                    <option key={priority}>{priority}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              タグ
              <input
                value={form.tags}
                onChange={(event) => setForm({ ...form, tags: event.target.value })}
                placeholder="例：note, GPT, 収益化"
              />
            </label>

            <button className="primary-button" type="submit">
              <Plus size={18} />
              保存する
            </button>
          </form>

          <section className="list-panel">
            <div className="list-header">
              <div>
                <h2>{active.label}</h2>
                <p>{filteredItems.length}件を表示中</p>
              </div>
              <label className="search-box">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="検索"
                />
              </label>
            </div>

            <div className="cards">
              {filteredItems.map((item) => (
                <article className="idea-card" key={item.id} style={getStatusStyle(item.status)}>
                  <div className="card-topline">
                    <label className="status-pill">
                      <span className="sr-only">{item.title}の状態</span>
                      <select
                        className="status-select"
                        value={item.status}
                        onChange={(event) => updateItem(item.id, { status: event.target.value })}
                        aria-label={`${item.title}の状態を変更`}
                      >
                        {statuses[activeTab].map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </label>
                    <button
                      className="icon-button"
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      aria-label={`${item.title}を削除`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="meta-row">
                    <span>
                      <ClipboardList size={14} />
                      優先度 {item.priority}
                    </span>
                    <span>
                      <CalendarDays size={14} />
                      {new Intl.DateTimeFormat('ja-JP', {
                        month: 'short',
                        day: 'numeric',
                      }).format(new Date(item.createdAt))}
                    </span>
                  </div>
                  {item.tags && (
                    <div className="tag-row">
                      {item.tags.split(',').map((tag) => (
                        <span key={tag.trim()}>{tag.trim()}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))}

              {filteredItems.length === 0 && (
                <div className="empty-state">
                  <Lightbulb size={28} />
                  <h3>まだ該当するメモがありません</h3>
                  <p>思いついた断片からで大丈夫です。あとで育てられる形で保存しておきましょう。</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
