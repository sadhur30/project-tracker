import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import Sidebar from '../components/Sidebar';
import { getClients, createClient, updateClient, deleteClient } from '../services/api';

function Clients() {
  const [clients, setClients] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const fetchClients = async () => {
    const res = await getClients();
    setClients(res.data);
  };

  useEffect(() => { fetchClients(); }, []);

  const handleOpen = (client = null) => {
    setEditing(client);
    setForm(client || { name: '', email: '', phone: '', company: '' });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await updateClient(editing.id, form);
    } else {
      await createClient(form);
    }
    setOpen(false);
    fetchClients();
  };

  const handleDelete = async (id) => {
    await deleteClient(id);
    fetchClients();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0a1628' }}>
      <Sidebar />
      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>Clients</Typography>
          {isAdmin && <Button variant="contained" onClick={() => handleOpen()} sx={{ background: '#4f8ef7' }}>+ Add Client</Button>}
        </Box>
        <TableContainer component={Paper} sx={{ background: '#112240', borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Name', 'Email', 'Phone', 'Company', isAdmin ? 'Actions' : ''].map((h) => (
                  <TableCell key={h} sx={{ color: '#94a3b8', fontWeight: 700 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell sx={{ color: '#fff' }}>{client.name}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{client.email}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{client.phone}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{client.company}</TableCell>
                  <TableCell>
                    {isAdmin && <Button size="small" onClick={() => handleOpen(client)} sx={{ color: '#4f8ef7', mr: 1 }}>Edit</Button>}
                    {isAdmin && <Button size="small" onClick={() => handleDelete(client.id)} sx={{ color: '#ef4444' }}>Delete</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { background: '#112240', color: '#fff' } }}>
          <DialogTitle>{editing ? 'Edit Client' : 'Add Client'}</DialogTitle>
          <DialogContent>
            {['name', 'email', 'phone', 'company'].map((field) => (
              <TextField
                key={field} fullWidth label={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                margin="normal" sx={{ input: { color: '#fff' }, label: { color: '#aaa' } }}
              />
            ))}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)} sx={{ color: '#94a3b8' }}>Cancel</Button>
            <Button onClick={handleSave} variant="contained" sx={{ background: '#4f8ef7' }}>Save</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}

export default Clients;