import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField, Chip,
  MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import Sidebar from '../components/Sidebar';
import { getProjects, createProject, updateProject, deleteProject } from '../services/api';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', status: 'active', deadline: '' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const fetchProjects = async () => {
    const res = await getProjects();
    setProjects(res.data);
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleOpen = (project = null) => {
    setEditing(project);
    setForm(project || { name: '', description: '', status: 'active', deadline: '' });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await updateProject(editing.id, form);
    } else {
      await createProject(form);
    }
    setOpen(false);
    fetchProjects();
  };

  const handleDelete = async (id) => {
    await deleteProject(id);
    fetchProjects();
  };

  const getStatusColor = (status) => {
    if (status === 'in-progress') return 'primary';
    if (status === 'completed') return 'success';
    if (status === 'on-hold') return 'warning';
    return 'default';
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0a1628' }}>
      <Sidebar />
      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>Projects</Typography>
          {isAdmin && <Button variant="contained" onClick={() => handleOpen()} sx={{ background: '#4f8ef7' }}>+ New Project</Button>}
        </Box>
        <TableContainer component={Paper} sx={{ background: '#112240', borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Name', 'Description', 'Status', 'Deadline', isAdmin ? 'Actions' : ''].map((h) => (
                  <TableCell key={h} sx={{ color: '#94a3b8', fontWeight: 700 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell sx={{ color: '#fff' }}>{project.name}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{project.description}</TableCell>
                  <TableCell>
                    <Chip label={project.status} color={getStatusColor(project.status)} size="small" />
                  </TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{project.deadline ? new Date(project.deadline).toLocaleDateString() : '-'}</TableCell>
                  <TableCell>
                    {isAdmin && <Button size="small" onClick={() => handleOpen(project)} sx={{ color: '#4f8ef7', mr: 1 }}>Edit</Button>}
                    {isAdmin && <Button size="small" onClick={() => handleDelete(project.id)} sx={{ color: '#ef4444' }}>Delete</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { background: '#fff', color: '#000', borderRadius: 3, minWidth: 400 } }}>
          <DialogTitle sx={{ color: '#000', fontWeight: 700 }}>{editing ? 'Edit Project' : 'New Project'}</DialogTitle>
          <DialogContent>
            <TextField
              fullWidth label="Name" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              margin="normal" />
            <TextField
              fullWidth label="Description" value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              margin="normal" multiline rows={3} />
            <FormControl fullWidth margin="normal">
              <InputLabel>Status</InputLabel>
              <Select
                value={form.status}
                label="Status"
                onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="in-progress">In Progress</MenuItem>
                <MenuItem value="on-hold">On Hold</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth label="Deadline" type="date" value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              margin="normal"
              InputLabelProps={{ shrink: true }} />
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

export default Projects;