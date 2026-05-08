import React, { useState, useEffect } from 'react';
import { Box, Grid, Paper, Typography, MenuItem, Select } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import PeopleIcon from '@mui/icons-material/People';
import BadgeIcon from '@mui/icons-material/Badge';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, PointElement, LineElement, Filler
} from 'chart.js';
import Sidebar from '../components/Sidebar';
import { getProjects, getTasks, getClients, getEmployees } from '../services/api';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Filler);

function StatCard({ title, value, icon, color }) {
  return (
    <Paper sx={{ p: 3, background: '#112240', borderRadius: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Box>
        <Typography variant="body2" sx={{ color: '#94a3b8', mb: 1 }}>{title}</Typography>
        <Typography variant="h4" sx={{ color, fontWeight: 700 }}>{value}</Typography>
      </Box>
      <Box sx={{ color, opacity: 0.7, fontSize: 40 }}>{icon}</Box>
    </Paper>
  );
}

function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, tasks: 0, clients: 0, employees: 0 });
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [weekFilter, setWeekFilter] = useState('This Week');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, t, c, e] = await Promise.all([
          getProjects(), getTasks(), getClients(), getEmployees()
        ]);
        setStats({ projects: p.data.length, tasks: t.data.length, clients: c.data.length, employees: e.data.length });
        setProjects(p.data);
        setTasks(t.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  // Donut chart data
  const projectStatusCounts = {
    'In Progress': projects.filter(p => p.status === 'in-progress').length,
    'Completed': projects.filter(p => p.status === 'completed').length,
    'On Hold': projects.filter(p => p.status === 'on-hold').length,
    'Not Started': projects.filter(p => p.status === 'active').length,
  };

  const donutData = {
    labels: ['In Progress', 'Completed', 'On Hold', 'Not Started'],
    datasets: [{
      data: Object.values(projectStatusCounts),
      backgroundColor: ['#4f8ef7', '#10b981', '#f59e0b', '#94a3b8'],
      borderWidth: 0,
    }],
  };

  const donutOptions = {
    cutout: '70%',
    plugins: {
      legend: { display: false },
    },
  };

  // Line chart data
  const lineData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Tasks',
      data: [5, 12, 13, 18, 11, 8, 14],
      borderColor: '#4f8ef7',
      backgroundColor: 'rgba(79,142,247,0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#4f8ef7',
      pointRadius: 5,
    }],
  };

  const lineOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' }, beginAtZero: true },
    },
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0a1628' }}>
      <Sidebar />
      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5" sx={{ color: '#fff', fontWeight: 700 }}>Dashboard</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, background: '#112240', px: 2, py: 1, borderRadius: 2 }}>
              <VisibilityIcon sx={{ color: '#94a3b8', fontSize: 16 }} />
              <Typography sx={{ color: '#94a3b8', fontSize: 13 }}>View Only</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, background: '#112240', px: 2, py: 1, borderRadius: 2 }}>
              <Typography sx={{ color: '#fff', fontSize: 13 }}>{user.name}</Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Total Projects" value={stats.projects} icon={<FolderIcon fontSize="large" />} color="#4f8ef7" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Total Tasks" value={stats.tasks} icon={<CheckBoxIcon fontSize="large" />} color="#10b981" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Total Clients" value={stats.clients} icon={<PeopleIcon fontSize="large" />} color="#f59e0b" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Total Employees" value={stats.employees} icon={<BadgeIcon fontSize="large" />} color="#f59e0b" />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3, background: '#112240', borderRadius: 3 }}>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 3 }}>Projects Overview</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Box sx={{ position: 'relative', width: 160, height: 160 }}>
                  <Doughnut data={donutData} options={donutOptions} />
                  <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
                    <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 22 }}>{stats.projects}</Typography>
                    <Typography sx={{ color: '#94a3b8', fontSize: 11 }}>Total</Typography>
                  </Box>
                </Box>
                <Box>
                  {[
                    { label: 'In Progress', color: '#4f8ef7', count: projectStatusCounts['In Progress'] },
                    { label: 'Completed', color: '#10b981', count: projectStatusCounts['Completed'] },
                    { label: 'On Hold', color: '#f59e0b', count: projectStatusCounts['On Hold'] },
                    { label: 'Not Started', color: '#94a3b8', count: projectStatusCounts['Not Started'] },
                  ].map((item) => (
                    <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
                      <Typography sx={{ color: '#94a3b8', fontSize: 13, flex: 1 }}>{item.label}</Typography>
                      <Typography sx={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{item.count}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3, background: '#112240', borderRadius: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>Tasks Overview</Typography>
                <Select
                  value={weekFilter}
                  onChange={(e) => setWeekFilter(e.target.value)}
                  size="small"
                  sx={{ color: '#94a3b8', background: '#0a1628', border: '1px solid #1e3a5f', borderRadius: 2, fontSize: 12 }}
                >
                  <MenuItem value="This Week">This Week</MenuItem>
                  <MenuItem value="Last Week">Last Week</MenuItem>
                  <MenuItem value="This Month">This Month</MenuItem>
                </Select>
              </Box>
              <Line data={lineData} options={lineOptions} />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default Dashboard;