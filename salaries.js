function getSalaries() {
    return JSON.parse(localStorage.getItem("salaries")) || [];
}

function saveSalaries(salaries) {
    localStorage.setItem("salaries", JSON.stringify(salaries));
}

function displaySalaries() {
    let list = document.getElementById("salaryList");
    list.innerHTML = "";

    let salaries = getSalaries();

    salaries.forEach((salary, index) => {
        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${salary.name}</h3>
            <p>Basic Salary: ${salary.basic} EGP</p>
            <p>Bonus: ${salary.bonus} EGP</p>
            <p>Deduction: ${salary.deduction} EGP</p>
            <h3>Net Salary: ${salary.net} EGP</h3>
            <button onclick="deleteSalary(${index})">Delete</button>
        `;

        list.appendChild(card);
    });
}

function addSalary() {
    let name = document.getElementById("employeeName").value.trim();
    let basic = Number(document.getElementById("basicSalary").value);
    let bonus = Number(document.getElementById("bonus").value) || 0;
    let deduction = Number(document.getElementById("deduction").value) || 0;

    if (!name || !document.getElementById("basicSalary").value || basic <= 0) {
        alert("Please enter a valid employee name and basic salary");
        return;
    }

    if (bonus < 0 || deduction < 0 || deduction > basic + bonus) {
        alert("Please check bonus and deduction values");
        return;
    }

    let net = basic + bonus - deduction;

    let salaries = getSalaries();

    salaries.push({
        name: name,
        basic: basic,
        bonus: bonus,
        deduction: deduction,
        net: net
    });

    saveSalaries(salaries);
    displaySalaries();

    alert("Salary calculated successfully!");

    document.getElementById("employeeName").value = "";
    document.getElementById("basicSalary").value = "";
    document.getElementById("bonus").value = "";
    document.getElementById("deduction").value = "";
}

function deleteSalary(index) {
    let salaries = getSalaries();

    salaries.splice(index, 1);

    saveSalaries(salaries);
    displaySalaries();
}

displaySalaries();