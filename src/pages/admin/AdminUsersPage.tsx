import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import { Plus, Shield, User, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const DEMO_USERS = [
  { id: '1', name: 'Super Administrator', email: 'admin@akais.edu.gh', role: 'super_admin', status: 'active' },
  { id: '2', name: 'Content Administrator', email: 'content@akais.edu.gh', role: 'content_admin', status: 'active' },
];

const FUTURE_ROLES = [
  { role: 'Headmaster', description: 'Full school management access', status: 'Phase 2' },
  { role: 'Teacher', description: 'Class and academic management', status: 'Phase 2' },
  { role: 'Student', description: 'Student portal access', status: 'Phase 2' },
  { role: 'Parent', description: 'Parent portal and results access', status: 'Phase 2' },
  { role: 'Accountant', description: 'Finance and fee management', status: 'Phase 2' },
];

const AdminUsersPage: React.FC = () => {
  const { currentUser } = useCMS();

  const roleLabel = (role: string) => role.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <AdminLayout title="User Management" subtitle="Manage admin users and roles">
      <div className="space-y-6 max-w-4xl">
        {/* Active Users */}
        <div className="bg-white rounded-lg border border-border overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-sm">Admin Users</h2>
            <button className="inline-flex items-center gap-2 bg-school-green text-white px-3 py-1.5 rounded text-xs font-medium hover:opacity-90 transition-opacity">
              <Plus size={12} /> Add User
            </button>
          </div>
          <div className="divide-y divide-border">
            {DEMO_USERS.map(user => (
              <div key={user.id} className="flex items-center gap-4 px-5 py-4">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  {user.role === 'super_admin'
                    ? <Shield size={15} className="text-school-green" />
                    : <User size={15} className="text-school-maroon" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">
                    {user.name}
                    {currentUser?.id === user.id && (
                      <span className="ml-2 text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded">You</span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    user.role === 'super_admin' ? 'bg-primary/10 text-school-green' : 'bg-secondary/10 text-school-maroon'
                  }`}>
                    {roleLabel(user.role)}
                  </span>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{user.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Role Matrix */}
        <div className="bg-white rounded-lg border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-sm">Role & Permissions Matrix</h2>
            <p className="text-xs text-muted-foreground mt-1">Current Phase 1 permissions. Phase 2 roles are planned.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  <th className="text-left py-2.5 px-4 font-semibold text-muted-foreground whitespace-nowrap">Module</th>
                  <th className="text-center py-2.5 px-4 font-semibold text-school-green whitespace-nowrap">Super Admin</th>
                  <th className="text-center py-2.5 px-4 font-semibold text-school-maroon whitespace-nowrap">Content Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { module: 'News Management', super: true, content: true },
                  { module: 'Event Management', super: true, content: true },
                  { module: 'Gallery Management', super: true, content: true },
                  { module: 'Page Management', super: true, content: true },
                  { module: 'Media Library', super: true, content: true },
                  { module: 'User Management', super: true, content: false },
                  { module: 'Settings', super: true, content: false },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-muted/20">
                    <td className="py-2.5 px-4 font-medium">{row.module}</td>
                    <td className="py-2.5 px-4 text-center">{row.super ? '✅' : '❌'}</td>
                    <td className="py-2.5 px-4 text-center">{row.content ? '✅' : '❌'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Future Roles */}
        <div className="bg-white rounded-lg border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-sm">Phase 2 Roles (Prepared Architecture)</h2>
            <p className="text-xs text-muted-foreground mt-1">These roles are architected and ready for Phase 2 implementation.</p>
          </div>
          <div className="divide-y divide-border">
            {FUTURE_ROLES.map(r => (
              <div key={r.role} className="flex items-center gap-4 px-5 py-3.5">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User size={13} className="text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{r.role}</div>
                  <div className="text-xs text-muted-foreground">{r.description}</div>
                </div>
                <span className="text-xs bg-muted text-muted-foreground/70 px-2 py-0.5 rounded-full">{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
