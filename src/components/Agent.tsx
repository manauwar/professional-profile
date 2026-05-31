// @ts-nocheck
import React, { useState } from 'react'
import { getAgentResponse } from '../utils/agentLogic'

export default function Agent(): JSX.Element {
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState('Ask about profile experience, skills, projects, education, or contact info.')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!query.trim()) {
      setError('Please enter a question.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const localAnswer = getAgentResponse(query)
      setAnswer(localAnswer)
    } catch (err) {
      setError('Unable to process the question locally.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section style={{ margin: '2rem auto', maxWidth: '860px', padding: '1.5rem', borderRadius: '20px', background: 'rgba(255,255,255,0.85)', boxShadow: '0 20px 50px rgba(0,0,0,0.08)' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.75rem', color: '#2c2155' }}>Profile Agent</h2>
      <p style={{ marginBottom: '1rem', lineHeight: '1.6', color: '#444' }}>
        Ask a question about the professional profile and get a concise, structured answer.
      </p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about experience, skills, projects, education, or contact info"
          style={{ width: '100%', padding: '0.9rem 1rem', borderRadius: '14px', border: '1px solid #d7d7e3', fontSize: '1rem' }}
        />
        <button type="submit" style={{ padding: '0.95rem 1.25rem', borderRadius: '14px', border: 'none', background: '#5d44ff', color: '#fff', fontWeight: '700', cursor: 'pointer' }}>
          {loading ? 'Asking...' : 'Ask Agent'}
        </button>
      </form>
      {error && <p style={{ marginTop: '1rem', color: '#b00020' }}>{error}</p>}
      {answer && (
        <div style={{ marginTop: '1.5rem', padding: '1.25rem', borderRadius: '16px', background: '#f6f5ff', color: '#1f1351' }}>
          <strong>Agent reply:</strong>
          <p style={{ marginTop: '0.75rem', lineHeight: '1.7' }}>{answer}</p>
        </div>
      )}
    </section>
  )
}
