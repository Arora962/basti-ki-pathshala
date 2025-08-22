import React from 'react'

export default function About(){
  return (
    <main className="hero">
      <section className="content">
        <h2>About Basti Ki Pathshala</h2>
        <p className="lead">Basti Ki Pathshala Foundation is a community-driven initiative that brings learning and support to underserved neighbourhoods. We run after-school classes, creative clubs, teacher training, and outreach programs designed to help children thrive and their families plan for a better future.</p>
        <div className="cards">
          <div className="card">
            <h3>Our Mission</h3>
            <p>To provide accessible education, mentorship and opportunity to children and families in informal settlements — helping break the cycle of poverty through consistent, high-quality learning experiences.</p>
          </div>
          <div className="card">
            <h3>What We Do</h3>
            <p>We run tutoring sessions, creative clubs, teacher workshops and community outreach. Our approach emphasises play-based learning, life skills and community participation so children build confidence and curiosity.</p>
          </div>
          <div className="card">
            <h3>Get Involved</h3>
            <p>Volunteer, intern, or partner with us — your time, skills or donations directly support classes, learning materials and community initiatives.</p>
          </div>
        </div>

        <section style={{marginTop:20}}>
          <h3>Why education matters</h3>
          <p>Education offers children a pathway out of poverty, empowers them to make better choices, and builds resilience and hope. By investing in local learning spaces, we help children imagine and work toward a brighter future.</p>
        </section>

        <section style={{marginTop:20}}>
          <h3>Team & Intern insights</h3>
          <p>Our volunteers and interns report that working with the children is transformative — both for the learners and for the volunteers. Training local teachers on child-centred techniques is a multiplier that improves learning across neighbourhood schools.</p>
        </section>

        <div style={{marginTop:20}}>
          <a className="cta" href="https://bastikipathshala.org/donate">Donate</a>
          <a className="secondary" href="/apply" style={{marginLeft:12}}>Join as Volunteer</a>
        </div>
      </section>
    </main>
  )
}
