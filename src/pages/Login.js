import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import {
  Box, Button, TextField, Typography, Paper, Alert
} from '@mui/material';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await login(email, password);
      localStorage.setItem('token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a1628' }}>
      <Paper sx={{ p: 4, width: 400, background: '#112240', color: '#fff', borderRadius: 3 }}>
        <Typography variant="h5" sx={{ mb: 1, fontWeight: 700, color: '#4f8ef7' }}>
          🗂 ProjectTrack
        </Typography>
        <Typography variant="h6" sx={{ mb: 3, color: '#fff' }}>
          Welcome back 👋
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <TextField
          fullWidth label="Email" variant="outlined" margin="normal"
          value={email} onChange={(e) => setEmail(e.target.value)}
          sx={{ input: { color: '#fff' }, label: { color: '#aaa' }, mb: 2 }}
        />
        <TextField
          fullWidth label="Password" type="password" variant="outlined" margin="normal"
          value={password} onChange={(e) => setPassword(e.target.value)}
          sx={{ input: { color: '#fff' }, label: { color: '#aaa' }, mb: 2 }}
        />
        <Button
          fullWidth variant="contained" onClick={handleLogin}
          sx={{ mt: 2, py: 1.5, background: '#4f8ef7', fontWeight: 700, fontSize: 16 }}
        >
          Sign In
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;