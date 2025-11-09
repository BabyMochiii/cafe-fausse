import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const res = await fetch('/api/newsletter', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (res.ok) {
        setMsg({type:'success', text:data.message});
        setEmail('');
      } else {
        setMsg({type:'error', text:data.error || 'Failed to subscribe'});
      }
    } catch (err) {
      setMsg({type:'error', text:'Server unreachable'});
    }
  };

  return (
    <section className="newsletter-section">
      <h2>Newsletter Signup</h2>
      <form onSubmit={submit} className="newsletter-form">
        <label>
          Email:
          <input 
            type="email" 
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            placeholder="you@example.com" 
            required 
          />
        </label>
        <button type="submit">Subscribe</button>
      </form>
      {msg && <div className={msg.type==='success' ? 'success' : 'error'}>{msg.text}</div>}
    </section>
  );
}
