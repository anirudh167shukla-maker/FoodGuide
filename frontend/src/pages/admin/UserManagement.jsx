import React, { useState, useEffect } from 'react';
import { Search, UserCheck, UserX, Shield, Store, User as UserIcon } from 'lucide-react';
import { adminService } from '../../services/api';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { Badge } from '../../components/common/Badge';

export const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (roleFilter !== 'ALL') params.role = roleFilter;
      const res = await adminService.getUsers(params);
      if (res.success && Array.isArray(res.data)) {
        setUsers(res.data);
      }
    } catch {
      // Fallback
      setUsers([
        {
          id: 1,
          name: 'System Administrator',
          email: 'admin@foodguide.com',
          role: 'ADMIN',
          is_active: true,
          phone: '+1555000001',
          created_at: '2026-08-20',
        },
        {
          id: 2,
          name: 'Mario Rossi',
          email: 'mario@bistro.com',
          role: 'RESTAURANT_OWNER',
          is_active: true,
          phone: '+1555000002',
          created_at: '2026-08-21',
        },
        {
          id: 3,
          name: 'Priya Sharma',
          email: 'priya@spicehub.com',
          role: 'RESTAURANT_OWNER',
          is_active: true,
          phone: '+1555000003',
          created_at: '2026-08-22',
        },
        {
          id: 5,
          name: 'John Doe',
          email: 'john@example.com',
          role: 'CUSTOMER',
          is_active: true,
          phone: '+1555000005',
          created_at: '2026-08-23',
        },
        {
          id: 6,
          name: 'Emily Watson',
          email: 'emily@example.com',
          role: 'CUSTOMER',
          is_active: false,
          phone: '+1555000006',
          created_at: '2026-08-24',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, roleFilter]);

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = !currentStatus;
    try {
      await adminService.toggleUserStatus(id, newStatus);
    } catch {
      // Fallback
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, is_active: newStatus } : u))
    );
  };

  const getRoleBadge = (role) => {
    if (role === 'ADMIN') return <Badge variant="purple">Admin</Badge>;
    if (role === 'RESTAURANT_OWNER') return <Badge variant="primary">Owner</Badge>;
    return <Badge variant="default">Customer</Badge>;
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      <AdminSidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-6 max-w-6xl">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">User Management</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            View, search, and manage customer, owner, and admin accounts
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-100 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:w-80 relative">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-purple-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-100 p-1 rounded-2xl text-xs font-bold">
            {['ALL', 'CUSTOMER', 'RESTAURANT_OWNER', 'ADMIN'].map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  roleFilter === r
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {r === 'ALL' ? 'All Roles' : r.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-subtle overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-6">User</th>
                  <th className="py-3.5 px-6">Role</th>
                  <th className="py-3.5 px-6">Phone</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-700">
                          {u.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{u.name}</p>
                          <p className="text-slate-400 text-[11px]">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">{getRoleBadge(u.role)}</td>
                    <td className="py-4 px-6">{u.phone || '—'}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          u.is_active
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            u.is_active ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        <span>{u.is_active ? 'Active' : 'Disabled'}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {u.role !== 'ADMIN' && (
                        <button
                          onClick={() => handleToggleStatus(u.id, u.is_active)}
                          className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                            u.is_active
                              ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                              : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                          }`}
                        >
                          {u.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
