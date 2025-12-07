const API_BASE_URL = '/api/users';

// Tab Management
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Load users if viewing users tab
    if (tabName === 'users') {
        loadUsers();
    }
}

// Form Handling
async function handleSubmit(event) {
    event.preventDefault();
    
    const userId = document.getElementById('user-id').value;
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        age: parseInt(document.getElementById('age').value),
        bio: document.getElementById('bio').value
    };
    
    try {
        let response;
        if (userId) {
            // Update user
            response = await fetch(`${API_BASE_URL}/${userId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
        } else {
            // Register user
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
        }
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(result.message || 'Operation successful!', 'success');
            resetForm();
            if (document.getElementById('users-tab').classList.contains('active')) {
                loadUsers();
            }
        } else {
            showMessage(result.message || 'Operation failed!', 'error');
        }
    } catch (error) {
        showMessage('An error occurred: ' + error.message, 'error');
    }
}

// Load Users
async function loadUsers() {
    try {
        const response = await fetch(API_BASE_URL);
        const result = await response.json();
        
        const usersList = document.getElementById('users-list');
        
        if (result.success && result.data && result.data.length > 0) {
            usersList.innerHTML = result.data.map(user => `
                <div class="user-card">
                    <h3>${escapeHtml(user.name)}</h3>
                    <p><strong>Email:</strong> ${escapeHtml(user.email)}</p>
                    <p><strong>Age:</strong> ${user.age}</p>
                    ${user.bio ? `<p><strong>Bio:</strong> ${escapeHtml(user.bio)}</p>` : ''}
                    <p><strong>Joined:</strong> ${formatDate(user.createdAt)}</p>
                    <div class="user-actions">
                        <button class="btn-edit" onclick="editUser(${user.id})">Edit</button>
                        <button class="btn-delete" onclick="deleteUser(${user.id})">Delete</button>
                    </div>
                </div>
            `).join('');
        } else {
            usersList.innerHTML = `
                <div class="empty-state">
                    <p>No users found. Register a new user to get started!</p>
                </div>
            `;
        }
    } catch (error) {
        showMessage('Error loading users: ' + error.message, 'error');
    }
}

// Edit User
async function editUser(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        const result = await response.json();
        
        if (result.success && result.data) {
            const user = result.data;
            document.getElementById('user-id').value = user.id;
            document.getElementById('name').value = user.name;
            document.getElementById('email').value = user.email;
            document.getElementById('age').value = user.age;
            document.getElementById('bio').value = user.bio || '';
            document.getElementById('form-title').textContent = 'Update User';
            document.getElementById('submit-btn').textContent = 'Update';
            document.getElementById('cancel-btn').style.display = 'block';
            
            // Switch to register tab
            showTab('register');
            document.querySelectorAll('.tab-button')[0].classList.add('active');
        } else {
            showMessage(result.message || 'Error loading user', 'error');
        }
    } catch (error) {
        showMessage('Error loading user: ' + error.message, 'error');
    }
}

// Delete User
async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage('User deleted successfully!', 'success');
            loadUsers();
        } else {
            showMessage(result.message || 'Error deleting user', 'error');
        }
    } catch (error) {
        showMessage('Error deleting user: ' + error.message, 'error');
    }
}

// Reset Form
function resetForm() {
    document.getElementById('user-form').reset();
    document.getElementById('user-id').value = '';
    document.getElementById('form-title').textContent = 'Register New User';
    document.getElementById('submit-btn').textContent = 'Register';
    document.getElementById('cancel-btn').style.display = 'none';
}

// Show Message
function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 3000);
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

