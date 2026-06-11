import { useEffect, useState } from 'react'
import './App.css'
import type { VotingResults } from '@votacionesya/types'

function App() {
  const [results, setResults] = useState<VotingResults | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        // Pointing to LocalStack S3
        const response = await fetch('http://localhost:4566/voting-results/results.json');
        if (!response.ok) throw new Error('Failed to fetch results');
        const data = await response.json();
        setResults(data);
      } catch (err) {
        setError('Waiting for results to be generated...');
        console.error(err);
      }
    };

    fetchResults();
    const interval = setInterval(fetchResults, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <h1>Votaciones Ya - Realtime Results</h1>
      
      {error && <p className="status">{error}</p>}
      
      {results && (
        <div className="dashboard">
          <div className="total-card">
            <h2>Total Votes: {results.totalVotes.toLocaleString()}</h2>
            <p>Last Updated: {new Date(results.lastUpdated).toLocaleTimeString()}</p>
          </div>

          <div className="results-grid">
            <section>
              <h3>Overall Results</h3>
              <ul>
                {results.overall.map(r => (
                  <li key={r.candidateId}>
                    <strong>{r.candidateId}:</strong> {r.count.toLocaleString()} votes
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3>By Region</h3>
              {results.byRegion.map(reg => (
                <div key={reg.region} className="region-block">
                  <h4>{reg.region}</h4>
                  <ul>
                    {reg.candidates.map(c => (
                      <li key={c.candidateId}>{c.candidateId}: {c.count}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
