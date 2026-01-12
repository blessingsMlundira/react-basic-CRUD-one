import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BASE } from '../api'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Alert from '@mui/material/Alert'

export default function Signup(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setErr(null)
    try{
      const res = await fetch(`${BASE}/api/auth/signup`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const j = await res.json()
      if (!res.ok) throw new Error(j.error || 'Signup failed')
      localStorage.setItem('token', j.token)
      nav('/')
    }catch(err){ setErr(err.message) }
  }

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
          <PersonAddIcon />
        </Avatar>
        <Typography component="h1" variant="h5">Create account</Typography>
        {err && <Alert severity="error" sx={{ mt:2 }}>{err}</Alert>}
        <Box component="form" onSubmit={submit} sx={{ mt: 1 }}>
          <TextField margin="normal" required fullWidth label="Username" autoFocus value={username} onChange={e=>setUsername(e.target.value)} />
          <TextField margin="normal" required fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <Button type="submit" fullWidth sx={{ mt: 2 }}>Create account</Button>
        </Box>
      </Box>
    </Container>
  )
}
