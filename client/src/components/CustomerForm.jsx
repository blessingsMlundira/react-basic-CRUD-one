import React, { useEffect, useState } from 'react'
import { BASE } from '../api'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import AddIcon from '@mui/icons-material/Add'

export default function CustomerForm({ editing, onSaved, token }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(()=>{
    if (editing){ setName(editing.name||''); setEmail(editing.email||''); setPhone(editing.phone||''); setNotes(editing.notes||'') }
    else { setName(''); setEmail(''); setPhone(''); setNotes('') }
  }, [editing])

  const submit = async (e) => {
    e && e.preventDefault()
    const payload = { name, email, phone, notes }
    if (editing && editing.id){
      const res = await fetch(`${BASE}/api/customers/${editing.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) })
      const j = await res.json(); onSaved(j)
    } else {
      const res = await fetch(`${BASE}/api/customers`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(payload) })
      const j = await res.json(); onSaved(j)
    }
    setName(''); setEmail(''); setPhone(''); setNotes('')
  }

  return (
    <Box component="form" onSubmit={submit}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems="center">
        <TextField required label="Name" value={name} onChange={e=>setName(e.target.value)} />
        <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <TextField label="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <TextField label="Notes" value={notes} onChange={e=>setNotes(e.target.value)} />
        <Button type="submit" startIcon={<AddIcon />}>{editing? 'Update' : 'Add'}</Button>
      </Stack>
    </Box>
  )
}
