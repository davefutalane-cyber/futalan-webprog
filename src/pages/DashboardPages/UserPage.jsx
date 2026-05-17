import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import { createUser, getUsers, updateUser } from '../../services/UserService';

const roleOptions = ['All', 'Admin', 'Editor', 'Viewer'];
const genderOptions = ['All', 'Male', 'Female'];
const statusOptions = ['All', 'Active', 'Inactive'];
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

const blankForm = {
  firstName: '',
  lastName: '',
  email: '',
  username: '',
  password: '',
  contactNumber: '',
  age: '',
  role: 'Viewer',
  gender: 'Female',
  status: 'Active',
};

const validateUser = (user) => {
  const errors = {};

  if (!user.firstName.trim()) {
    errors.firstName = 'First name is required.';
  }

  if (!user.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }

  if (!user.email.trim()) {
    errors.email = 'Email is required.';
  }

  if (!user.username.trim()) {
    errors.username = 'Username is required.';
  } else if (/\s/.test(user.username)) {
    errors.username = 'Username must not contain spaces.';
  }

  if (user.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!/^\d{11}$/.test(user.contactNumber)) {
    errors.contactNumber = 'Contact number must be 11 digits.';
  }

  if (!/^\d+$/.test(user.age)) {
    errors.age = 'Age must be a number only.';
  }

  return errors;
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [form, setForm] = useState(blankForm);
  const [formErrors, setFormErrors] = useState({});
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editErrors, setEditErrors] = useState({});
  const [pageError, setPageError] = useState('');

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch((error) => setPageError(error.message));
  }, []);

  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        const searchValue = search.toLowerCase();
        const matchesSearch =
          user.firstName.toLowerCase().includes(searchValue) ||
          user.lastName.toLowerCase().includes(searchValue) ||
          user.email.toLowerCase().includes(searchValue) ||
          user.username.toLowerCase().includes(searchValue);
        const matchesRole = roleFilter === 'All' || user.role === roleFilter;
        const matchesGender =
          genderFilter === 'All' || user.gender === genderFilter;
        const matchesStatus =
          statusFilter === 'All' || user.status === statusFilter;

        return matchesSearch && matchesRole && matchesGender && matchesStatus;
      }),
    [genderFilter, roleFilter, search, statusFilter, users]
  );

  const activeUsers = filteredUsers.filter((user) => user.status === 'Active');

  const updateForm = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => ({ ...currentErrors, [field]: '' }));
  };

  const updateEditingUser = (field, value) => {
    setEditingUser((currentUser) => ({ ...currentUser, [field]: value }));
    setEditErrors((currentErrors) => ({ ...currentErrors, [field]: '' }));
  };

  const handleAddUser = async () => {
    const errors = validateUser(form);

    if (Object.keys(errors).length) {
      setFormErrors(errors);
      return;
    }

    try {
      const createdUser = await createUser({
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        username: form.username.trim(),
      });

      setUsers((currentUsers) => [...currentUsers, createdUser]);
      setForm(blankForm);
      setFormErrors({});
      setIsAddDialogOpen(false);
    } catch (error) {
      setFormErrors({ email: error.message });
    }
  };

  const handleDisableUser = async (userId) => {
    const user = users.find((item) => item.id === userId);

    if (!user) {
      return;
    }

    const updatedUser = {
      ...user,
      status: user.status === 'Active' ? 'Inactive' : 'Active',
    };

    try {
      const savedUser = await updateUser(userId, updatedUser);
      setUsers((currentUsers) =>
        currentUsers.map((item) => (item.id === userId ? savedUser : item))
      );
    } catch (error) {
      setPageError(error.message);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser({ ...user });
    setEditErrors({});
  };

  const handleSaveUser = async () => {
    const errors = validateUser(editingUser);

    if (Object.keys(errors).length) {
      setEditErrors(errors);
      return;
    }

    try {
      const savedUser = await updateUser(editingUser.id, editingUser);

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === editingUser.id ? savedUser : user
        )
      );
      setEditingUser(null);
    } catch (error) {
      setEditErrors({ email: error.message });
    }
  };

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'firstName', headerName: 'First Name', width: 140 },
    { field: 'lastName', headerName: 'Last Name', width: 140 },
    { field: 'email', headerName: 'Email', width: 240 },
    { field: 'username', headerName: 'Username', width: 140 },
    { field: 'role', headerName: 'Role', width: 120 },
    { field: 'gender', headerName: 'Gender', width: 120 },
    { field: 'age', headerName: 'Age', width: 90 },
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
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filterable: false,
      width: 190,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button size="small" onClick={() => handleEditUser(params.row)}>
            Edit
          </Button>
          <Button
            color={params.row.status === 'Active' ? 'warning' : 'success'}
            size="small"
            variant="outlined"
            onClick={() => handleDisableUser(params.row.id)}
          >
            {params.row.status === 'Active' ? 'Disable' : 'Enable'}
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box
        sx={{
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 2,
          background:
            'linear-gradient(135deg, rgba(141,182,73,0.14), rgba(8,16,24,0.9) 45%, rgba(13,21,31,0.96))',
          p: { xs: 2.5, md: 3 },
        }}
      >
        <Typography variant="overline" sx={{ color: '#b9d48a' }} fontWeight={700}>
          Identity Access
        </Typography>
        <Typography variant="h4" fontWeight={900} gutterBottom>
          Users Management
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 640 }}>
          Maintain staff profiles, access roles, and account status from a single administrative console.
        </Typography>
        {pageError && (
          <Typography color="error" sx={{ mt: 1 }}>
            {pageError}
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(3, 1fr)',
          },
        }}
      >
        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Filtered Users
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {filteredUsers.length}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Active Users
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {activeUsers.length}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={statCardSx}>
          <CardContent>
            <Typography color="text.secondary" variant="body2">
              Roles
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {roleOptions.length - 1}
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Search and Filter
          </Typography>

          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={2}
            alignItems={{ xs: 'stretch', lg: 'center' }}
            sx={{ mb: 2 }}
          >
            <TextField
              label="Search first name, last name, email, or username"
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              sx={{ flex: 1 }}
            />

            <Button
              variant="contained"
              onClick={() => {
                setForm(blankForm);
                setFormErrors({});
                setIsAddDialogOpen(true);
              }}
              sx={{
                minWidth: 120,
                bgcolor: '#8db649',
                color: '#05070c',
                fontWeight: 800,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': { bgcolor: '#7aa63c' },
              }}
            >
              Add User
            </Button>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="role-filter-label">Role</InputLabel>
              <Select
                labelId="role-filter-label"
                label="Role"
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
              >
                {roleOptions.map((role) => (
                  <MenuItem key={role} value={role}>
                    {role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="gender-filter-label">Gender</InputLabel>
              <Select
                labelId="gender-filter-label"
                label="Gender"
                value={genderFilter}
                onChange={(event) => setGenderFilter(event.target.value)}
              >
                {genderOptions.map((gender) => (
                  <MenuItem key={gender} value={gender}>
                    {gender}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel id="status-filter-label">Status</InputLabel>
              <Select
                labelId="status-filter-label"
                label="Status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                {statusOptions.map((status) => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Box sx={{ height: 450, width: '100%' }}>
            <DataGrid
              rows={filteredUsers}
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

      <Dialog
        fullWidth
        maxWidth="md"
        open={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
      >
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              pt: 1,
            }}
          >
            <TextField
              error={Boolean(formErrors.firstName)}
              helperText={formErrors.firstName}
              label="First name"
              size="small"
              value={form.firstName}
              onChange={(event) => updateForm('firstName', event.target.value)}
            />
            <TextField
              error={Boolean(formErrors.lastName)}
              helperText={formErrors.lastName}
              label="Last name"
              size="small"
              value={form.lastName}
              onChange={(event) => updateForm('lastName', event.target.value)}
            />
            <TextField
              error={Boolean(formErrors.email)}
              helperText={formErrors.email}
              label="Email"
              size="small"
              value={form.email}
              onChange={(event) => updateForm('email', event.target.value)}
            />
            <TextField
              error={Boolean(formErrors.username)}
              helperText={formErrors.username || 'No spaces allowed.'}
              label="Username"
              size="small"
              value={form.username}
              onChange={(event) => updateForm('username', event.target.value)}
            />
            <TextField
              error={Boolean(formErrors.password)}
              helperText={formErrors.password || 'At least 8 characters.'}
              label="Password"
              size="small"
              type="password"
              value={form.password}
              onChange={(event) => updateForm('password', event.target.value)}
            />
            <TextField
              error={Boolean(formErrors.contactNumber)}
              helperText={formErrors.contactNumber || 'Must be 11 digits.'}
              label="Contact number"
              size="small"
              value={form.contactNumber}
              onChange={(event) =>
                updateForm('contactNumber', event.target.value)
              }
            />
            <TextField
              error={Boolean(formErrors.age)}
              helperText={formErrors.age || 'Numbers only.'}
              label="Age"
              size="small"
              value={form.age}
              onChange={(event) => updateForm('age', event.target.value)}
            />
            <FormControl size="small">
              <InputLabel id="form-role-label">Role</InputLabel>
              <Select
                labelId="form-role-label"
                label="Role"
                value={form.role}
                onChange={(event) => updateForm('role', event.target.value)}
              >
                {roleOptions
                  .filter((role) => role !== 'All')
                  .map((role) => (
                    <MenuItem key={role} value={role}>
                      {role}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
            <FormControl size="small">
              <InputLabel id="form-gender-label">Gender</InputLabel>
              <Select
                labelId="form-gender-label"
                label="Gender"
                value={form.gender}
                onChange={(event) => updateForm('gender', event.target.value)}
              >
                {genderOptions
                  .filter((gender) => gender !== 'All')
                  .map((gender) => (
                    <MenuItem key={gender} value={gender}>
                      {gender}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
            <FormControl size="small">
              <InputLabel id="form-status-label">Status</InputLabel>
              <Select
                labelId="form-status-label"
                label="Status"
                value={form.status}
                onChange={(event) => updateForm('status', event.target.value)}
              >
                {statusOptions
                  .filter((status) => status !== 'All')
                  .map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
              </Select>
              <FormHelperText>Choose initial account status.</FormHelperText>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddUser}>
            Add User
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        fullWidth
        maxWidth="sm"
        open={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
      >
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          {editingUser && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <TextField
                error={Boolean(editErrors.firstName)}
                helperText={editErrors.firstName}
                label="First name"
                value={editingUser.firstName}
                onChange={(event) =>
                  updateEditingUser('firstName', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.lastName)}
                helperText={editErrors.lastName}
                label="Last name"
                value={editingUser.lastName}
                onChange={(event) =>
                  updateEditingUser('lastName', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.email)}
                helperText={editErrors.email}
                label="Email"
                value={editingUser.email}
                onChange={(event) =>
                  updateEditingUser('email', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.username)}
                helperText={editErrors.username || 'No spaces allowed.'}
                label="Username"
                value={editingUser.username}
                onChange={(event) =>
                  updateEditingUser('username', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.password)}
                helperText={editErrors.password || 'At least 8 characters.'}
                label="Password"
                type="password"
                value={editingUser.password}
                onChange={(event) =>
                  updateEditingUser('password', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.contactNumber)}
                helperText={editErrors.contactNumber || 'Must be 11 digits.'}
                label="Contact number"
                value={editingUser.contactNumber}
                onChange={(event) =>
                  updateEditingUser('contactNumber', event.target.value)
                }
              />
              <TextField
                error={Boolean(editErrors.age)}
                helperText={editErrors.age || 'Numbers only.'}
                label="Age"
                value={editingUser.age}
                onChange={(event) =>
                  updateEditingUser('age', event.target.value)
                }
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingUser(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveUser}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersPage;
