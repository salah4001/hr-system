function getDepartments() {
    return JSON.parse(localStorage.getItem("departments")) || [];
}

function saveDepartments(departments) {
    localStorage.setItem("departments", JSON.stringify(departments));
}

function displayDepartments() {
    let departmentList = document.getElementById("departmentList");
    departmentList.innerHTML = "";

    let departments = getDepartments();

    departments.forEach((department, index) => {
        let card = document.createElement("div");
        card.className = "card";

        let title = document.createElement("h3");
        title.textContent = department;

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            let newName = prompt("Enter New Name:", department);

            if (newName && newName.trim() !== "") {
                departments[index] = newName.trim();
                saveDepartments(departments);
                displayDepartments();
            }
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            departments.splice(index, 1);
            saveDepartments(departments);
            displayDepartments();
        };

        card.appendChild(title);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        departmentList.appendChild(card);
    });
}

function addDepartment() {
    let name = prompt("Enter Department Name:");

    if (name && name.trim() !== "") {
        let departments = getDepartments();
        departments.push(name.trim());

        saveDepartments(departments);
        displayDepartments();
    }
}

displayDepartments();