function toggleFields() {
    var userType = document.getElementById("userType").value;
    var rollField = document.getElementById("rollField");
    var deptField = document.getElementById("deptField");
    if (userType === "Student") {
 rollField.style.display = "block";
    deptField.style.display = "none";
    } else if (userType === "Teacher") {
 deptField.style.display = "block";
rollField.style.display = "none";
    } else {
 rollField.style.display = "none";
    deptField.style.display = "none";
    }
}
