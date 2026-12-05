function getEmployees() {
    return JSON.parse(localStorage.getItem("employees")) || [];
}

function saveEmployees(employees) {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function displayEmployees() {
    let employees = getEmployees();
    let list = document.getElementById("employeeList");
    let search = document.getElementById("searchEmployee").value.toLowerCase();

    list.innerHTML = "";

    employees.forEach((employee, index) => {
        if (!employee.name.toLowerCase().includes(search)) return;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.position}</td>
            <td>${employee.department}</td>
            <td>${employee.salary}</td>
            <td>
    <button onclick="toggleStatus(${index})">
        ${employee.status}
    </button>
</td>
            <td>
                <button onclick="viewEmployee(${index})">View Details</button>
<button onclick="editEmployee(${index})">Edit</button>
<button onclick="deleteEmployee(${index})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });
}

function addEmployee() {
    let name = prompt("Employee Name:");
    if (!name || !name.trim()) return;

    let position = prompt("Employee Position:");
    if (!position || !position.trim()) return;

let department = document.getElementById("employeeDepartment").value;

if (!department) {
    alert("Please select a department");
    return;
}

    let salary = Number(prompt("Employee Salary:"));

    if (!Number.isFinite(salary) || salary <= 0) {
        alert("Enter a valid salary");
        return;
    }

    let employees = getEmployees();

    employees.push({
        id: Date.now(),
        name: name.trim(),
        position: position.trim(),
        department: department.trim(),
        salary: salary,
        status: "Active"
    });

    saveEmployees(employees);
    displayEmployees();
}

function editEmployee(index) {
    let employees = getEmployees();
    let employee = employees[index];

    let name = prompt("New Name:", employee.name);
    if (name === null || !name.trim()) return;

    let position = prompt("New Position:", employee.position);
    if (position === null || !position.trim()) return;

    let department = prompt("New Department:", employee.department);
    if (department === null || !department.trim()) return;

    let salary = Number(prompt("New Salary:", employee.salary));

    if (!Number.isFinite(salary) || salary <= 0) {
        alert("Invalid salary");
        return;
    }

    employee.name = name.trim();
    employee.position = position.trim();
    employee.department = department.trim();
    employee.salary = salary;

    saveEmployees(employees);
    displayEmployees();
}

function deleteEmployee(index) {
    if (!confirm("Delete this employee?")) return;

    let employees = getEmployees();
    employees.splice(index, 1);

    saveEmployees(employees);
    displayEmployees();
}
function toggleStatus(index) {
    let employees = getEmployees();

    if (employees[index].status === "Active") {
        employees[index].status = "Inactive";
    } else {
        employees[index].status = "Active";
    }

    saveEmployees(employees);
    displayEmployees();
}
function viewEmployee(index) {
    let employees = getEmployees();
    let employee = employees[index];

    alert(
        "Employee Details\n" +
        "Name: " + employee.name + "\n" +
        "Position: " + employee.position + "\n" +
        "Department: " + employee.department + "\n" +
        "Salary: " + employee.salary + " EGP\n" +
        "Status: " + employee.status
    );
}
function loadDepartments() {
    let departments = JSON.parse(localStorage.getItem("departments")) || [];
    let select = document.getElementById("employeeDepartment");

    select.innerHTML = '<option value="">Select Department</option>';

    departments.forEach(department => {
        let option = document.createElement("option");
        option.value = department;
        option.textContent = department;
        select.appendChild(option);
    });
}
loadDepartments();
displayEmployees();