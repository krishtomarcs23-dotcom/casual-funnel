import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Heatmap() {
  const [pageUrls, setPageUrls] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState('');
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/events/sessions')
      .then(r => r.json())
      .then(async sessions => {
        const results = await Promise.all(
          sessions.map(s =>
            fetch(`/api/events/sessions/${encodeURIComponent(s.session_id)}`).then(r => r.json())
          )
        );
        const urls = [...new Set(results.flat().map(e => e.page_url))];
        setPageUrls(urls);
        if (urls.length) setSelectedUrl(urls[0]);
      });
  }, []);

  useEffect(() => {
    if (!selectedUrl) return;
    setLoading(true);
    fetch(`/api/events/clicks?page_url=${encodeURIComponent(selectedUrl)}`)
      .then(r => r.json())
      .then(setClicks)
      .finally(() => setLoading(false));
  }, [selectedUrl]);

  const maxX = 1920;
  const maxY = 1080;

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Heatmap</h1>
      <p><Link href="/">Back to Sessions</Link></p>

      <select value={selectedUrl} onChange={e => setSelectedUrl(e.target.value)} style={{ width: '100%', padding: 8, marginBottom: 20 }}>
        {pageUrls.map(url => (
          <option key={url} value={url}>{url}</option>
        ))}
      </select>

      {loading && <p>Loading click data...</p>}

      {!loading && clicks.length > 0 && (
        <div style={{ position: 'relative', border: '1px solid #ccc', background: '#f9f9f9', width: 800, height: 500, overflow: 'hidden' }}>
          <p style={{ padding: 8, margin: 0, fontSize: 12, color: '#666' }}>Click positions for: {selectedUrl}</p>
          {clicks.map((c, i) => (
            <div
              key={c._id || i}
              title={`(${c.x}, ${c.y})`}
              style={{
                position: 'absolute',
                left: Math.min((c.x / maxX) * 800, 780),
                top: Math.min((c.y / maxY) * 500, 480),
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'rgba(220, 50, 50, 0.6)',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
              }}
            />
          ))}
        </div>
      )}

      {!loading && selectedUrl && clicks.length === 0 && (
        <p>No click data for this page.</p>
      )}
    </div>
  );
}
