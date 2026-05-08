import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import Sidebar from '../components/Sidebar';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../services/api';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: '', department: '' });
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleOpen = (employee = null) => {
    setEditing(employee);
    setForm(employee || { name: '', email: '', role: '', department: '' });
    setOpen(true);
  };

  const handleSave = async () => {
    if (editing) {
      await updateEmployee(editing.id, form);
    } else {
      await createEmployee(form);
    }
    setOpen(false);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    fetchEmployees();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0a1628' }}>
      <Sidebar />
      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>Employees</Typography>
          {isAdmin && <Button variant="contained" onClick={() => handleOpen()} sx={{ background: '#4f8ef7' }}>+ Add Employee</Button>}
        </Box>
        <TableContainer component={Paper} sx={{ background: '#112240', borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Name', 'Email', 'Role', 'Department', isAdmin ? 'Actions' : ''].map((h) => (
                  <TableCell key={h} sx={{ color: '#94a3b8', fontWeight: 700 }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell sx={{ color: '#fff' }}>{employee.name}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{employee.email}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{employee.role}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{employee.department}</TableCell>
                  <TableCell>
                    {isAdmin && <Button size="small" onClick={() => handleOpen(employee)} sx={{ color: '#4f8ef7', mr: 1 }}>Edit</Button>}
                    {isAdmin && <Button size="small" onClick={() => handleDelete(employee.id)} sx={{ color: '#ef4444' }}>Delete</Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { background: '#112240', color: '#fff' } }}>
          <DialogTitle>{editing ? 'Edit Employee' : 'Add Employee'}</DialogTitle>
          <DialogContent>
            {['name', 'email', 'role', 'department'].map((field) => (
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

export default Employees;