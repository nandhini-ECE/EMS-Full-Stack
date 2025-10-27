const apiUrl = "http://localhost:8080/users";

const userForm = document.getElementById("userForm");
const userTable = document.getElementById("userTable");
const refreshBtn = document.getElementById("refreshBtn");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const userIdInput = document.getElementById("userId");
const alertContainer = document.getElementById("alertContainer");

document.addEventListener("DOMContentLoaded", fetchUsers);
refreshBtn.addEventListener("click", fetchUsers);

userForm.addEventListener("submit", function(e){
    e.preventDefault();
    const id = userIdInput.value;
    const userData = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        department: document.getElementById("department").value
    };

    if(id){
        updateUser(id, userData);
    } else {
        addUser(userData);
    }
});

cancelBtn.addEventListener("click", () => {
    resetForm();
});

// Fetch users and render table
function fetchUsers() {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => renderUsers(data))
    .catch(err => showAlert("danger", "Failed to fetch users."));
}

// Render users in table
function renderUsers(users) {
    userTable.innerHTML = "";
    if(users.length === 0){
        userTable.innerHTML = `<tr><td colspan="4">No users found</td></tr>`;
        return;
    }
    users.forEach(user => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.department}</td>
            <td>
                <button class="btn btn-warning btn-sm me-1" onclick="editUser(${user.id}, '${user.name}', ${user.age}, '${user.department}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        `;
        userTable.appendChild(tr);
    });
}

// Add user
function addUser(user) {
    fetch(apiUrl, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(() => {
        showAlert("success", "User added successfully!");
        fetchUsers();
        resetForm();
    })
    .catch(err => showAlert("danger", "Failed to add user."));
}

// Edit user
function editUser(id, name, age, department){
    userIdInput.value = id;
    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("department").value = department;
    submitBtn.textContent = "Update User";
}

// Update user
function updateUser(id, user) {
    fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(user)
    })
    .then(res => {
        if(!res.ok) throw new Error("Update failed");
        return res.json();
    })
    .then(() => {
        showAlert("success", "User updated successfully!");
        fetchUsers();
        resetForm();
    })
    .catch(err => showAlert("danger", "Failed to update user."));
}

// Delete user
function deleteUser(id) {
    if(confirm("Are you sure you want to delete this user?")){
        fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then(() => {
            showAlert("success", "User deleted successfully!");
            fetchUsers();
        })
        .catch(err => showAlert("danger", "Failed to delete user."));
    }
}

// Reset form
function resetForm(){
    userForm.reset();
    userIdInput.value = "";
    submitBtn.textContent = "Add User";
}

// Show alert
function showAlert(type, message){
    const alert = document.createElement("div");
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.role = "alert";
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    alertContainer.appendChild(alert);
    setTimeout(() => alert.remove(), 3000);
}




