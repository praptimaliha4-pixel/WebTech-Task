function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let dept = document.getElementById("dept").value;

    if (name === "" || roll === "" || dept === "") {
        alert("All fields are required!");
        return;
    }

    let table = document.getElementById("studentTable");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${roll}</td>
        <td>${dept}</td>
        <td><button class="delete-btn" onclick="deleteRow(this)">Delete</button></td>
    `;

    table.appendChild(row);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("dept").value = "";
}

function deleteRow(button) {
    let row = button.parentElement.parentElement;
    row.remove();
}
