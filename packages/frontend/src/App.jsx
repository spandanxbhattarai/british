import React, { useEffect, useState } from 'react'

export default function App() {
  const [msg, setMsg] = useState('loading...')

  async function fetchMessage() {
    try {
      const res = await fetch('/api/message')
      const data = await res.json()
      setMsg(data.message)
    } catch (err) {
      setMsg('error: ' + String(err))
    }
  }

  useEffect(() => {
    fetchMessage()
  }, [])

  return (
    React.createElement('div', { style: { fontFamily: 'Arial, sans-serif', padding: 20 } },
      React.createElement('h1', null, 'Frontend Page'),
      React.createElement('p', null, 'Message from backend:'),
      React.createElement('pre', null, msg),
      React.createElement('button', { onClick: fetchMessage }, 'Refresh')
    )
  )
}
