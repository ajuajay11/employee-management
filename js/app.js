const API_URL = "https://jsonplaceholder.typicode.com/users";
let employees = [];

 async function fetchEmployees() {
  const res = await fetch(API_URL);
  const data = await res.json();

  employees = data.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.username,
    department: user.company.name
  }));

  renderTable();
}

 function renderTable() {
  let html = `
    <table>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
        <th>Department</th>
        <th>Action</th>
      </tr>
  `;

  employees.forEach(emp => {
    html += `
      <tr>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.role}</td>
        <td>${emp.department}</td>
        <td>
          <button class="btn-delete" onclick="deleteEmployee(${emp.id})">
  Delete
</button>
        </td>
      </tr>
    `;
  });

  html += "</table>";
  document.getElementById("table").innerHTML = html;
}

window.deleteEmployee = function (id) {
  employees = employees.filter(emp => emp.id !== id);
  renderTable();
  showToast("Employee deleted successfully", "error");
};

 const modal = document.getElementById("modal");

document.getElementById("openModal").onclick = () => {
  modal.style.display = "flex";
};

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 2500);
}

document.getElementById("saveEmployee").onclick = () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const role = document.getElementById("role").value;
  const department = document.getElementById("department").value;

  if (!name || !email || !role || !department) {
    showToast("All fields are required", "error");
    return;
  }

  employees.push({
    id: Date.now(),
    name,
    email,
    role,
    department
  });

  renderTable();
  modal.style.display = "none";

  document.querySelectorAll(".modal-content input")
    .forEach(i => i.value = "");

  showToast("Employee added successfully", "success");
};


 fetchEmployees();
