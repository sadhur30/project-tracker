import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField, Chip
} from '@mui/material';
import Sidebar from '../components/Sidebar';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium', deadline: '' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleOpen = (task = null) => {
    setEditing(task);
    setForm(task || { title: '', description: '', status: 'todo', priority: 'medium', deadline: '' });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await updateTask(editing.id, form);
    } else {
      await createTask(form);
    }
    setOpen(false);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'error';
    if (priority === 'medium') return 'warning';
    return 'success';
  };

  const getStatusColor = (status) => {
    if (status === 'todo') return 'default';
    if (status === 'in-progress') return 'primary';
    return 'success';
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0a1628' }}>
      <Sidebar />
      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>Tasks</Typography>
          {isAdmin && <Button variant="contained" onClick={() => handleOpen()} sx={{ background: '#4f8ef7' }}>+ New Task</Button>}
        </Box>
        <TableContainer component={Paper} sx={{ background: '#112240', borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Title', 'Description', 'Status', 'Priority', 'Deadline', isAdmin ? 'Actions' : ''].map((h) => (
                  <TableCell key={h} sx={{ color: '#94a3b8', fontWeight: 700 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell sx={{ color: '#fff' }}>{task.title}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{task.description}</TableCell>
                  <TableCell>
                    <Chip label={task.status} color={getStatusColor(task.status)} size="small" />
                  </TableCell>
                  <TableCell>
                    <Chip label={task.priority} color={getPriorityColor(task.priority)} size="small" />
                  </TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{task.deadline ? new Date(task.deadline).toLocaleDateString() : '-'}</TableCell>
                  <TableCell>
                    {isAdmin && <Button size="small" onClick={() => handleOpen(task)} sx={{ color: '#4f8ef7', mr: 1 }}>Edit</Button>}
                    {isAdmin && <Button size="small" onClick={() => handleDelete(task.id)} sx={{ color: '#ef4444' }}>Delete</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { background: '#112240', color: '#fff' } }}>
          <DialogTitle>{editing ? 'Edit Task' : 'New Task'}</DialogTitle>
          <DialogContent>
            <TextField fullWidth label="Title" value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              margin="normal" sx={{ input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField fullWidth label="Description" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              margin="normal" multiline rows={3} sx={{ textarea: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField fullWidth label="Status" value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              margin="normal" sx={{ input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField fullWidth label="Priority" value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
              margin="normal" sx={{ input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField fullWidth label="Deadline" type="date" value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              margin="normal" InputLabelProps={{ shrink: true }} sx={{ input: { color: '#fff' }, label: { color: '#aaa' } }} />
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

export default Tasks;