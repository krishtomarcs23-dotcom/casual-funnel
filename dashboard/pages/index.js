import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events/sessions')
      .then(r => r.json())
      .then(setSessions)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading sessions...</p>;

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Sessions</h1>
      <p><Link href="/heatmap">View Heatmap</Link></p>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Session ID</th><th>Events</th><th></th></tr>
        </thead>
        <tbody>
          {sessions.map(s => (
            <tr key={s.session_id}>
              <td style={{ fontFamily: 'monospace', fontSize: 13 }}>{s.session_id}</td>
              <td>{s.total_events}</td>
              <td><Link href={`/session/${s.session_id}`}>View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
