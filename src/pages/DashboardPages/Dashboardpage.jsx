import React, { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import LinearProgress from '@mui/material/LinearProgress';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { DataGrid } from '@mui/x-data-grid';
import { Gauge } from '@mui/x-charts/Gauge';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';

const departmentLabels = ['IT', 'Marketing', 'Finance', 'Operations'];
const statusLabels = ['All', 'Active', 'Inactive'];
const visitGoal = 360;
const chartColors = ['#8db649', '#38bdf8', '#f59e0b', '#c084fc'];
const statCardSx = {
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '0 auto 0 0',
    width: 4,
    background: '#8db649',
  },
};

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  {
    field: 'fullName',
    headerName: 'User',
    description: 'Full user name',
    sortable: false,
    width: 180,
    valueGetter: (value, row) =>
      `${row.firstName || ''} ${row.lastName || ''}`,
  },
  {
    field: 'department',
    headerName: 'Department',
    width: 150,
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 130,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={params.value === 'Active' ? 'success' : 'warning'}
        size="small"
        variant="outlined"
      />
    ),
  },
  {
    field: 'age',
    headerName: 'Age',
    type: 'number',
    width: 90,
  },
  {
    field: 'visits',
    headerName: 'Monthly Visits',
    type: 'number',
    width: 150,
  },
  {
    field: 'satisfaction',
    headerName: 'Rating',
    type: 'number',
    width: 100,
  },
  {
    field: 'lastLogin',
    headerName: 'Last Login',
    width: 130,
  },
];

const rows = [
  {
    id: 1,
    lastName: 'Dela Cruz',
    firstName: 'Andrea',
    age: 21,
    department: 'IT',
    status: 'Active',
    visits: 42,
    satisfaction: 96,
    lastLogin: 'Apr 30',
  },
  {
    id: 2,
    lastName: 'Santos',
    firstName: 'Miguel',
    age: 24,
    department: 'Marketing',
    status: 'Active',
    visits: 35,
    satisfaction: 88,
    lastLogin: 'Apr 29',
  },
  {
    id: 3,
    lastName: 'Reyes',
    firstName: 'Janelle',
    age: 23,
    department: 'Finance',
    status: 'Active',
    visits: 29,
    satisfaction: 91,
    lastLogin: 'Apr 30',
  },
  {
    id: 4,
    lastName: 'Garcia',
    firstName: 'Paolo',
    age: 22,
    department: 'Operations',
    status: 'Inactive',
    visits: 18,
    satisfaction: 74,
    lastLogin: 'Apr 20',
  },
  {
    id: 5,
    lastName: 'Torres',
    firstName: 'Bianca',
    age: 25,
    department: 'IT',
    status: 'Active',
    visits: 48,
    satisfaction: 98,
    lastLogin: 'May 1',
  },
  {
    id: 6,
    lastName: 'Flores',
    firstName: 'Carlo',
    age: 26,
    department: 'Marketing',
    status: 'Inactive',
    visits: 14,
    satisfaction: 69,
    lastLogin: 'Apr 18',
  },
  {
    id: 7,
    lastName: 'Ramos',
    firstName: 'Elaine',
    age: 27,
    department: 'Finance',
    status: 'Active',
    visits: 31,
    satisfaction: 90,
    lastLogin: 'Apr 28',
  },
  {
    id: 8,
    lastName: 'Mendoza',
    firstName: 'Luis',
    age: 28,
    department: 'Operations',
    status: 'Active',
    visits: 38,
    satisfaction: 84,
    lastLogin: 'Apr 27',
  },
  {
    id: 9,
    lastName: 'Castillo',
    firstName: 'Sofia',
    age: 23,
    department: 'IT',
    status: 'Active',
    visits: 45,
    satisfaction: 95,
    lastLogin: 'May 1',
  },
];

const activityTrend = [185, 214, 248, 260, 286, 300];
const activityMonths = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];

const getAverage = (items, field) => {
  if (!items.length) {
    return 0;
  }

  return items.reduce((sum, item) => sum + item[field], 0) / items.length;
};

function DashboardPage() {
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRows = useMemo(
    () =>
      rows.filter((row) => {
        const matchesDepartment =
          departmentFilter === 'All' || row.department === departmentFilter;
        const matchesStatus =
          statusFilter === 'All' || row.status === statusFilter;

        return matchesDepartment && matchesStatus;
      }),
    [departmentFilter, statusFilter]
  );

  const totalVisits = filteredRows.reduce((sum, row) => sum + row.visits, 0);
  const activeUsers = filteredRows.filter((row) => row.status === 'Active').length;
  const activeRate = filteredRows.length
    ? Math.round((activeUsers / filteredRows.length) * 100)
    : 0;
  const visitGoalRate = Math.min(Math.round((totalVisits / visitGoal) * 100), 100);
  const averageAge = getAverage(filteredRows, 'age');
  const averageSatisfaction = getAverage(filteredRows, 'satisfaction');
  const topUser = [...filteredRows].sort((a, b) => b.visits - a.visits)[0];

  const departmentVisits = departmentLabels.map((department) =>
    filteredRows
      .filter((row) => row.department === department)
      .reduce((total, row) => total + row.visits, 0)
  );

  const statusData = ['Active', 'Inactive'].map((status, index) => ({
    id: index,
    value: filteredRows.filter((row) => row.status === status).length,
    label: status,
  }));

  const recentActivity = [...filteredRows]
    .sort((a, b) => b.visits - a.visits)
    .slice(0, 4);

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(141,182,73,0.14), rgba(8,16,24,0.9) 45%, rgba(13,21,31,0.96))',
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Box>
          <Typography variant="overline" sx={{ color: '#b9d48a' }} fontWeight={700}>
            Executive Intelligence
          </Typography>
          <Typography variant="h4" fontWeight={900} gutterBottom>
            Dashboard
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 650 }}>
            A live command view for user activity, department performance, and system engagement signals.
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <FormControl size="small" sx={{ minWidth: 170 }}>
            <InputLabel id="department-filter-label">Department</InputLabel>
            <Select
              labelId="department-filter-label"
              label="Department"
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
            >
              <MenuItem value="All">All Departments</MenuItem>
              {departmentLabels.map((department) => (
                <MenuItem key={department} value={department}>
                  {department}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <ToggleButtonGroup
            exclusive
            size="small"
            value={statusFilter}
            onChange={(event, nextStatus) => {
              if (nextStatus) {
                setStatusFilter(nextStatus);
              }
            }}
            sx={{
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: 2,
              overflow: 'hidden',
              backgroundColor: 'rgba(4,7,12,0.5)',
              '& .MuiToggleButton-root': {
                border: 0,
                borderRadius: 0,
                color: '#cbd5e1',
                fontWeight: 800,
                px: 2,
                textTransform: 'none',
                '&:hover': {
                  color: '#f8fafc',
                  backgroundColor: 'rgba(255,255,255,0.07)',
                },
                '&.Mui-selected': {
                  color: '#05070c',
                  backgroundColor: '#8db649',
                },
                '&.Mui-selected:hover': {
                  backgroundColor: '#9fc85a',
                },
              },
            }}
          >
            {statusLabels.map((status) => (
              <ToggleButton key={status} value={status}>
                {status}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Stack>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(4, 1fr)',
          },
        }}
      >
        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Filtered Users
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {filteredRows.length}
            </Typography>
            <Typography color="success.main" variant="body2">
              {activeUsers} active accounts
            </Typography>
          </CardContent>
        </Card>

        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Average Age
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {averageAge.toFixed(1)}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              Updates with filters
            </Typography>
          </CardContent>
        </Card>

        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Monthly Visits
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {totalVisits}
            </Typography>
            <LinearProgress
              value={visitGoalRate}
              variant="determinate"
              sx={{ mt: 1.5, height: 8, borderRadius: 2 }}
            />
          </CardContent>
        </Card>

        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Satisfaction
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {Math.round(averageSatisfaction)}%
            </Typography>
            <Typography color="text.secondary" variant="body2">
              Average user rating
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1.35fr 0.65fr' },
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight={700}>
              Department Visits
            </Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
              Department totals respond to the selected filters.
            </Typography>
            <BarChart
              series={[{ data: departmentVisits, label: 'Visits' }]}
              colors={chartColors}
              height={300}
              xAxis={[
                {
                  data: departmentLabels,
                  scaleType: 'band',
                },
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight={700}>
              Account Status
            </Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
              Distribution of active and inactive users.
            </Typography>
            <PieChart
              colors={chartColors}
              series={[
                {
                  data: statusData,
                  innerRadius: 35,
                  paddingAngle: 3,
                },
              ]}
              height={220}
            />
            <Divider sx={{ my: 2 }} />
            <Stack direction="row" justifyContent="space-around">
              <Box textAlign="center">
                <Gauge width={110} height={110} value={activeRate} />
                <Typography variant="body2">Active</Typography>
              </Box>
              <Box textAlign="center">
                <Gauge width={110} height={110} value={visitGoalRate} />
                <Typography variant="body2">Visit Goal</Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight={700}>
              Activity Trend
            </Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
              Monthly dashboard visits across the semester.
            </Typography>
            <LineChart
              height={260}
              colors={chartColors}
              series={[{ data: activityTrend, label: 'Visits' }]}
              xAxis={[{ scaleType: 'point', data: activityMonths }]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight={700}>
              Activity Highlights
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {topUser
                ? `${topUser.firstName} ${topUser.lastName} has the highest visits in the current view.`
                : 'No records match the current filters.'}
            </Typography>

            <List dense sx={{ mt: 1 }}>
              {recentActivity.map((user) => (
                <ListItem
                  key={user.id}
                  divider
                  secondaryAction={
                    <Chip label={`${user.visits} visits`} size="small" />
                  }
                >
                  <ListItemText
                    primary={`${user.firstName} ${user.lastName}`}
                    secondary={`${user.department} - ${user.status}`}
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight={700}>
            Users Overview
          </Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
            Table records match the active dashboard filters.
          </Typography>

          <Box sx={{ height: 420, width: '100%' }}>
            <DataGrid
              rows={filteredRows}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { pageSize: 5 },
                },
              }}
              pageSizeOptions={[5, 10]}
              checkboxSelection
              disableRowSelectionOnClick
            />
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight={700}>
            Location Map
          </Typography>
          <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
            National University Manila location marker.
          </Typography>

          <Box
            sx={{
              height: 420,
              width: '100%',
              overflow: 'hidden',
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <MapContainer
              center={[14.604253, 120.994314]}
              zoom={15}
              scrollWheelZoom
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={[14.604253, 120.994314]}>
                <Popup>
                  National University Manila
                  <br />
                  J. P. Laurel St, Sampaloc, Manila
                </Popup>
              </Marker>
            </MapContainer>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default DashboardPage;
