import React from 'react'

export default function Impact(){
  return (
    <main className="hero light">
      <section className="content">
        <h2>Our Impact</h2>
        <p className="lead">Since inception, Basti Ki Pathshala has reached hundreds of children through community-based learning programs. We measure success by improved school attendance, confidence, and community participation.</p>
        <div className="impact-grid">
          <div className="impact-item">
            <strong>500+</strong>
            <span>Children reached</span>
          </div>
          <div className="impact-item">
            <strong>50+</strong>
            <span>Active volunteers</span>
          </div>
          <div className="impact-item">
            <strong>20+</strong>
            <span>Community workshops</span>
          </div>
        </div>
        <section className="stories">
          <h3>Stories from the field</h3>
          <article className="story">
            <h4>Learning through play</h4>
            <p>Children who attend our creative clubs show increased curiosity and better collaboration skills.</p>
          </article>
          <article className="story">
            <h4>Teacher training</h4>
            <p>Local teachers adopt child-centred techniques that make classrooms more engaging.</p>
          </article>
        </section>
      </section>
    </main>
  )
}
