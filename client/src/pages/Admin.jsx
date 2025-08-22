import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Admin(){
  const [list, setList] = useState([])
  useEffect(()=>{fetchList()}, [])
  const fetchList = async ()=>{
  const url = import.meta.env.VITE_API_URL || 'http://localhost:5500/api'
    const res = await axios.get(`${url}/applicants`)
    setList(res.data)
  }
  return (
    <div className="container">
      <h2>Applicants</h2>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Submitted</th></tr></thead>
        <tbody>
          {list.map(a=> (
            <tr key={a._id}><td>{a.name}</td><td>{a.email}</td><td>{a.role}</td><td>{new Date(a.createdAt).toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
