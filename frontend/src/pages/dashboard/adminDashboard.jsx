import React, { useState, useEffect } from 'react';

const AdminDashboard = () => {
  const [boards, setBoards] = useState([
    { id: 1, name: 'Project Alpha', members: ['alice@email.com', 'bob@email.com'], createdBy: 'admin' },
    { id: 2, name: 'Marketing Campaign', members: ['charlie@email.com'], createdBy: 'admin' },
  ]);
  
  const [newBoardName, setNewBoardName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [activeTab, setActiveTab] = useState('boards');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch('http://localhost:3000/userApi/getAllUser');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        
        if (!result.success) {
          throw new Error(result.message || 'Failed to fetch users');
        }
        
        // Filter out admin users
        const regularUsers = result.data.filter(user => user.role !== 'admin');
        setUsers(regularUsers);
      } catch (err) {
        setError('Error fetching users: ' + err.message);
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    if (activeTab === 'members') {
      fetchUsers();
    }
  }, [activeTab]);

  // Create new board
  const createBoard = () => {
    if (!newBoardName.trim()) {
      setError('Please enter a board name');
      return;
    }
    
    const newBoard = {
      id: Date.now(), // Better ID generation
      name: newBoardName.trim(),
      members: [],
      createdBy: 'admin'
    };
    setBoards([...boards, newBoard]);
    setNewBoardName('');
    setError('');
  };

  // Invite member to board
  const inviteToBoard = (boardId, email) => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, members: [...board.members, email.trim()] }
        : board
    ));
    setInviteEmail('');
    setError('');
  };

  // Remove member from board
  const removeMember = (boardId, email) => {
    setBoards(boards.map(board => 
      board.id === boardId 
        ? { ...board, members: board.members.filter(member => member !== email) }
        : board
    ));
  };

  // Delete board
  const deleteBoard = (boardId) => {
    setBoards(boards.filter(board => board.id !== boardId));
    setSelectedBoard(null);
  };

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px'
      }}>
        <h2 style={{ margin: '0 0 30px 0', fontSize: '24px', fontWeight: 'bold' }}>
          Admin Dashboard
        </h2>
        <nav>
          <div
            style={{
              padding: '12px 16px',
              margin: '8px 0',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: activeTab === 'boards' ? '#34495e' : 'transparent',
              transition: 'background-color 0.3s'
            }}
            onClick={() => setActiveTab('boards')}
          >
            📋 Boards
          </div>
          <div
            style={{
              padding: '12px 16px',
              margin: '8px 0',
              borderRadius: '6px',
              cursor: 'pointer',
              backgroundColor: activeTab === 'members' ? '#34495e' : 'transparent',
              transition: 'background-color 0.3s'
            }}
            onClick={() => setActiveTab('members')}
          >
            👥 Members
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px' }}>
        {/* Error Message Display */}
        {error && (
          <div style={{
            backgroundColor: '#e74c3c',
            color: 'white',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>{error}</span>
            <button
              onClick={() => setError('')}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              ×
            </button>
          </div>
        )}

        {activeTab === 'boards' && (
          <div>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px'
            }}>
              <h1 style={{ margin: 0, color: '#2c3e50', fontSize: '32px' }}>
                Board Management
              </h1>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="New board name"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && createBoard()}
                  style={{
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    width: '200px'
                  }}
                />
                <button
                  onClick={createBoard}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  Create Board
                </button>
              </div>
            </div>

            {/* Boards Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px'
            }}>
              {boards.map(board => (
                <div
                  key={board.id}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    border: selectedBoard?.id === board.id ? '2px solid #3498db' : '1px solid #e0e0e0'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '15px'
                  }}>
                    <h3 style={{ margin: 0, color: '#2c3e50' }}>{board.name}</h3>
                    <button
                      onClick={() => deleteBoard(board.id)}
                      style={{
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '5px 10px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                  
                  <div style={{ marginBottom: '15px' }}>
                    <strong>Members ({board.members.length}):</strong>
                    {board.members.length > 0 ? (
                      <div style={{ marginTop: '8px' }}>
                        {board.members.map((member, index) => (
                          <div
                            key={index}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '4px 0',
                              borderBottom: '1px solid #f0f0f0'
                            }}
                          >
                            <span style={{ fontSize: '14px' }}>{member}</span>
                            <button
                              onClick={() => removeMember(board.id, member)}
                              style={{
                                backgroundColor: '#e74c3c',
                                color: 'white',
                                border: 'none',
                                borderRadius: '3px',
                                padding: '2px 6px',
                                cursor: 'pointer',
                                fontSize: '10px'
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div style={{ color: '#7f8c8d', fontSize: '14px', marginTop: '5px' }}>
                        No members yet
                      </div>
                    )}
                  </div>

                  {/* Invite Section */}
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    marginTop: '15px'
                  }}>
                    <input
                      type="email"
                      placeholder="Enter email to invite"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && inviteToBoard(board.id, inviteEmail)}
                      style={{
                        flex: 1,
                        padding: '8px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '14px'
                      }}
                    />
                    <button
                      onClick={() => inviteToBoard(board.id, inviteEmail)}
                      style={{
                        backgroundColor: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '8px 12px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }}
                    >
                      Invite
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {boards.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#7f8c8d',
                backgroundColor: 'white',
                borderRadius: '8px',
                marginTop: '20px'
              }}>
                No boards created yet. Create your first board above!
              </div>
            )}
          </div>
        )}

        {activeTab === 'members' && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px'
            }}>
              <h1 style={{ color: '#2c3e50', margin: 0 }}>Member Overview</h1>
              
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  width: '300px'
                }}
              />
            </div>
            
            {loading && (
              <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#7f8c8d',
                backgroundColor: 'white',
                borderRadius: '8px'
              }}>
                Loading users...
              </div>
            )}
            
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              {!loading && filteredUsers.length > 0 ? (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
                      <th style={{ textAlign: 'left', padding: '12px', color: '#2c3e50' }}>Email</th>
                      <th style={{ textAlign: 'left', padding: '12px', color: '#2c3e50' }}>Name</th>
                      <th style={{ textAlign: 'left', padding: '12px', color: '#2c3e50' }}>Boards</th>
                      <th style={{ textAlign: 'left', padding: '12px', color: '#2c3e50' }}>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user._id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                        <td style={{ padding: '12px' }}>{user.email}</td>
                        <td style={{ padding: '12px' }}>
                          {user.userName || 'N/A'}
                        </td>
                        <td style={{ padding: '12px' }}>
                          {boards.filter(board => board.members.includes(user.email)).length} boards
                        </td>
                        <td style={{ padding: '12px' }}>
                          <span style={{
                            backgroundColor: user.role === 'admin' ? '#e74c3c' : '#3498db',
                            color: 'white',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: 'bold'
                          }}>
                            {user.role || 'user'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                !loading && (
                  <div style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: '#7f8c8d'
                  }}>
                    {searchTerm ? 'No users found matching your search.' : 'No regular users found.'}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;  