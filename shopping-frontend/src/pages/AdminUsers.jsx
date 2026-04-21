import { useState, useEffect } from 'react';
import { Table, Button, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { adminGetUsers, adminToggleAdmin } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaUserShield, FaUser } from 'react-icons/fa';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await adminGetUsers();
      setUsers(data);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAdmin = async (user) => {
    const isCurrentlyAdmin = user.roles.includes('ROLE_ADMIN');
    const action = isCurrentlyAdmin ? 'remove admin from' : 'make admin';
    if (!window.confirm(`Are you sure you want to ${action} "${user.username}"?`)) return;

    try {
      await adminToggleAdmin(user.id);
      toast.success(`Updated role for ${user.username}`);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update role');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <h3 className="mb-3">Manage Users</h3>

      <Table responsive striped hover>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Roles</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => {
            const hasAdmin = u.roles.includes('ROLE_ADMIN');
            return (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td className="fw-semibold">{u.username}</td>
                <td>{u.email}</td>
                <td>{u.phone || '-'}</td>
                <td>
                  {u.roles.map(role => (
                    <Badge key={role} bg={role === 'ROLE_ADMIN' ? 'danger' : 'primary'} className="me-1">
                      {role === 'ROLE_ADMIN' ? 'Admin' : 'User'}
                    </Badge>
                  ))}
                </td>
                <td>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}</td>
                <td>
                  <Button
                    size="sm"
                    variant={hasAdmin ? 'outline-warning' : 'outline-success'}
                    onClick={() => handleToggleAdmin(u)}
                  >
                    {hasAdmin ? (
                      <><FaUser className="me-1" />Remove Admin</>
                    ) : (
                      <><FaUserShield className="me-1" />Make Admin</>
                    )}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </>
  );
}
