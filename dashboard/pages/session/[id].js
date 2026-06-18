import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

export default function SessionDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/events/sessions/${encodeURIComponent(id)}`)
      .then(r => r.json())
      .then(setEvents)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading session events...</p>;

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h1>Session: {id}</h1>
      <p><Link href="/">Back to Sessions</Link></p>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Event</th>
            <th>Page URL</th>
            <th>Timestamp</th>
            <th>X</th>
            <th>Y</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e, i) => (
            <tr key={e._id}>
              <td>{i + 1}</td>
              <td>{e.event_type}</td>
              <td style={{ fontSize: 12, maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {e.page_url}
              </td>
              <td>{new Date(e.timestamp).toLocaleString()}</td>
              <td>{e.x ?? '-'}</td>
              <td>{e.y ?? '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
