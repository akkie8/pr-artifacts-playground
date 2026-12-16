import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import notices from './notices.json';

const TAGS = { info: 'お知らせ', new: '新機能', warn: 'メンテナンス' };

function App() {
  const [tag, setTag] = useState('all');
  const [read, setRead] = useState(new Set());
  const list = notices.filter(n => tag === 'all' || n.tag === tag);
  return (
    <main>
      <h1>お知らせ <span className="count">未読 {notices.length - read.size} 件</span></h1>
      <div className="filters">
        {['all', ...Object.keys(TAGS)].map(t => (
          <button key={t} className={t === tag ? 'on' : ''} aria-pressed={t === tag} onClick={() => setTag(t)}>{t === 'all' ? 'すべて' : TAGS[t]}</button>
        ))}
      </div>
      <table>
        <tbody>
          {list.map(n => (
            <tr key={n.id} className={read.has(n.id) ? 'read' : ''} onClick={() => setRead(new Set(read).add(n.id))}>
              <td className="date">{n.date}</td>
              <td><span className={'tag ' + n.tag}>{TAGS[n.tag]}</span>{n.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
