'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [markets, setMarkets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/markets')
      .then(res => res.json())
      .then(data => setMarkets(data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="container">
      <h1>Global Market Trading Hours</h1>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Market</th>
              <th>Timezone</th>
              <th>Open</th>
              <th>Close</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((m, i) => (
              <tr key={i}>
                <td>{m.market}</td>
                <td>{m.timezone}</td>
                <td>{m.open}</td>
                <td>{m.close}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}
