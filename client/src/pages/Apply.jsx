import React, { useState } from 'react'
import axios from 'axios'

export default function Apply(){
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: 'Volunteer', skills: '', comments: '' })
  const [status, setStatus] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const url = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
      await axios.post(`${url}/applicants`, form)
      setStatus('Submitted  thank you!')
      setForm({ name: '', email: '', phone: '', role: 'Volunteer', skills: '', comments: '' })
    } catch (err) {
      setStatus('Error submitting form')
    }
  }

  return (
    <div className="container">
      <h2>Volunteer / Intern Registration</h2>
      <p className="lead">Fill in the form and our team will get back to you.</p>
      <form onSubmit={submit} className="form">
        <label>Name<input required value={form.name} onChange={e=>setForm({...form, name: e.target.value})} /></label>
        <label>Email<input required value={form.email} onChange={e=>setForm({...form, email: e.target.value})} /></label>
        <label>Phone<input value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} /></label>
        <label>Role
          <select value={form.role} onChange={e=>setForm({...form, role: e.target.value})}>
            <option>Volunteer</option>
            <option>Intern</option>
          </select>
        </label>
        <label>Skills<textarea value={form.skills} onChange={e=>setForm({...form, skills: e.target.value})} /></label>
        <label>Comments<textarea value={form.comments} onChange={e=>setForm({...form, comments: e.target.value})} /></label>
        <button type="submit">Submit</button>
        <p style={{marginTop:12,color:'#6b7280'}}>{status}</p>
      </form>
    </div>
  )
}
