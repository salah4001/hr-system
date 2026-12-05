function getAttendance() {
    return JSON.parse(localStorage.getItem("attendance")) || [];
}

function saveAttendance(records) {
    localStorage.setItem("attendance", JSON.stringify(records));
}

function displayAttendance() {
    let list = document.getElementById("attendanceList");
    list.innerHTML = "";

    let records = getAttendance();

    records.forEach((record, index) => {
        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${record.name}</h3>
            <p>Check In: ${record.checkIn}</p>
            <p>Check Out: ${record.checkOut || "Not checked out"}</p>
            <button onclick="deleteRecord(${index})">Delete</button>
        `;

        list.appendChild(card);
    });
}

function checkIn() {
    let name = document.getElementById("employeeName").value.trim();

    if (!name) {
        alert("Please enter employee name");
        return;
    }

    let records = getAttendance();

    records.push({
        name: name,
        checkIn: new Date().toLocaleString(),
        checkOut: ""
    });

    saveAttendance(records);
    displayAttendance();

    document.getElementById("employeeName").value = "";
}

function checkOut() {
    let name = document.getElementById("employeeName").value.trim();

    if (!name) {
        alert("Please enter employee name");
        return;
    }

    let records = getAttendance();

    let record = records.findLast(
        item => item.name.toLowerCase() === name.toLowerCase()
        && item.checkOut === ""
    );

    if (!record) {
        alert("No active attendance record found");
        return;
    }

    record.checkOut = new Date().toLocaleString();

    saveAttendance(records);
    displayAttendance();

    document.getElementById("employeeName").value = "";
}

function deleteRecord(index) {
    let records = getAttendance();

    records.splice(index, 1);

    saveAttendance(records);
    displayAttendance();
}

displayAttendance();