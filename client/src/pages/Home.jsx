import React from 'react'

export default function Home(){
  return (
    <main className="hero">
      <section className="content">
        <h2>Learning starts here</h2>
        <p className="lead">Join Basti Ki Pathshala to support local children with after-school learning, creative clubs and teacher training.</p>
        <div style={{display:'flex',gap:12}}>
          <a style={{padding:'10px 14px',borderRadius:10,background:'#fff3ed',color:'#b03b1f',textDecoration:'none'}} href="/apply">Register to Volunteer</a>
          <a style={{padding:'10px 14px',borderRadius:10,background:'#fff3ed',color:'#b03b1f',textDecoration:'none'}} href="/about">Learn more</a>
        </div>
      </section>
    </main>
  )
}
