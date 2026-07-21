// src/pages/Admin/ManageUsers.jsx
import React, { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar/AdminSidebar';
import './ManageUsers.css';

const ManageUsers = () => {
  // State for users list
  const [users, setUsers] = useState([
    { id: 1, name: 'harithachirakala', email: 'harithachirakala@gmail.com', role: 'user', status: 'Active', joined: '11/7/2026', initials: 'h', avatarColor: '#00bfa5' },
    { id: 2, name: 'Haritha Ch', email: 'chharitha050@gmail.com', role: 'admin', status: 'Active', joined: '11/7/2026', initials: 'H', avatarColor: '#00bfa5' },
    { id: 3, name: 'John Doe', email: 'john@email.com', role: 'user', status: 'Inactive', joined: '12/7/2026', initials: 'J', avatarColor: '#00bfa5' },
  ]);

  // States for Search, Modal, and Edit
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form state for Add/Edit
  const [formData, setFormData] = useState({
    name: '', email: '', role: 'user', status: 'Active', initials: '', avatarColor: '#00bfa5', joined: new Date().toLocaleDateString()
  });

  // 🟢 Handle Search
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🟢 Handle Add/Edit Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const initials = formData.name.charAt(0).toUpperCase();
    
    if (editingUser) {
      // Update existing user
      setUsers(users.map(u => u.id === editingUser.id ? { ...editingUser, ...formData, initials } : u));
    } else {
      // Add new user
      const newUser = {
        id: users.length + 1,
        ...formData,
        initials: initials,
        joined: new Date().toLocaleDateString()
      };
      setUsers([...users, newUser]);
    }
    closeModal();
  };

  // 🟢 Handle Edit Click
  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData(user);
    setShowModal(true);
  };

  // 🟢 Handle Delete Click
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  // 🟢 NEW: Handle Activate / Deactivate Toggle
  const toggleStatus = (id) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' } : user
    ));
  };

  // 🟢 Close Modal & Reset
  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'user', status: 'Active', initials: '', avatarColor: '#00bfa5', joined: new Date().toLocaleDateString() });
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      
      <div className="admin-main-content">
        {/* Admin Navbar */}
        <div className="admin-navbar">
          <h2>Manage Users</h2>
          <div className="admin-nav-right">
            <div className="admin-search-box">
              <span>🔍</span>
              <input type="text" placeholder="Search..." />
            </div>
            <span className="admin-bell">🔔</span>
            <div className="admin-profile">
              <div className="admin-avatar">👤</div>
              <span>Haritha Ch</span>
            </div>
          </div>
        </div>

        <div className="manage-users-content">
          
          {/* Page Header */}
          <div className="manage-header">
            <div className="manage-icon-box">👥</div>
            <div>
              <h3>Manage Users</h3>
              <p>{users.length} registered users</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="manage-search-box">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search users..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Users Table */}
          <div className="users-list-container">
            
            {/* Table Header */}
            <div className="users-list-header">
              <span className="col-user">User</span>
              <span className="col-email">Email</span>
              <span className="col-role">Role</span>
              <span className="col-status">Status</span>
              <span className="col-joined">Joined</span>
              <span className="col-actions">Actions</span>
            </div>

            {/* User Rows */}
            <div className="users-list-body">
              {filteredUsers.map((user) => (
                <div key={user.id} className="user-row-card">
                  
                  <div className="col-user">
                    <div className="user-avatar" style={{ background: user.avatarColor }}>
                      {user.initials}
                    </div>
                    <span className="user-name">{user.name}</span>
                  </div>
                  
                  <div className="col-email">
                    {user.email}
                  </div>
                  
                  <div className="col-role">
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </div>

                  {/* 🟢 WORKING ACTIVATE / DEACTIVATE TOGGLE */}
                  <div className="col-status">
                    <button 
                      className={`status-badge ${user.status.toLowerCase()}`}
                      onClick={() => toggleStatus(user.id)}
                    >
                      {user.status}
                    </button>
                  </div>
                  
                  <div className="col-joined">
                    {user.joined}
                  </div>

                  {/* WORKING ACTION BUTTONS */}
                  <div className="col-actions">
                    <button className="action-btn edit-btn" onClick={() => handleEdit(user)}>
                      ✏️
                    </button>
                    <button className="action-btn delete-btn" onClick={() => handleDelete(user.id)}>
                      🗑️
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* FLOATING ADD USER BUTTON */}
          <button className="fab-add-btn" onClick={() => setShowModal(true)}>
            + Add User
          </button>

        </div>
      </div>

      {/* ADD/EDIT USER MODAL */}
      {showModal && (
        <div className="modal-overlay-admin" onClick={closeModal}>
          <div className="modal-content-admin" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-admin">
              <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <button className="modal-close-btn" onClick={closeModal}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form-admin">
              <div className="form-group-admin">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter name" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group-admin">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group-admin">
                <label>Role</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group-admin">
                <label>Status</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div className="modal-actions-admin">
                <button type="button" className="cancel-btn-admin" onClick={closeModal}>Cancel</button>
                <button type="submit" className="save-btn-admin">
                  {editingUser ? 'Update User' : 'Add User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageUsers;