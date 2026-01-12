import React, { useEffect, useState } from 'react'
import { BASE } from '../api'
import CustomerForm from '../components/CustomerForm'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import IconButton from '@mui/material/IconButton'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'

export default function Home(){
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)

  const token = localStorage.getItem('token')

  const load = async () => {
    setLoading(true)
    const res = await fetch(`${BASE}/api/customers`, { headers: { Authorization: `Bearer ${token}` } })
    const j = await res.json()
    setCustomers(j)
    setLoading(false)
  }

  useEffect(()=>{ load() }, [])

  const remove = async (id) => {
    await fetch(`${BASE}/api/customers/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    setCustomers(cust => cust.filter(c=>c.id !== id))
  }

  const upsert = (c) => {
    setCustomers(prev => {
      const idx = prev.findIndex(x=>x.id === c.id)
      if (idx === -1) return [c, ...prev]
      const copy = [...prev]; copy[idx] = c; return copy
    })
    setEditing(null)
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Customers</Typography>
      <CustomerForm onSaved={upsert} editing={editing} token={token} />
      {loading ? <div>Loading...</div> : (
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Notes</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.map(c => (
                <TableRow key={c.id}>
                  <TableCell>{c.id}</TableCell>
                  <TableCell>{c.name}</TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell>{c.notes}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={()=>setEditing(c)}><EditIcon /></IconButton>
                    <IconButton color="error" onClick={()=>remove(c.id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  )
}
