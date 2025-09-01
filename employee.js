let employees = [];
let editingIndex = null;

// ดึง element จาก DOM
const form = document.getElementById("employee-form");
const nameInput = document.getElementById("name");
const positionInput = document.getElementById("position");
const emailInput = document.getElementById("email");
const addressInput = document.getElementById("address");
const startDateInput = document.getElementById("start-date");
const supervisorInput = document.getElementById("supervisor");
const phoneInput = document.getElementById("phone");
const salaryInput = document.getElementById("salary");
const endDateInput = document.getElementById("end-date");
const employeeList = document.getElementById("employee-list");

// เมื่อกด submit ฟอร์ม
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const employee = {
        name: nameInput.value.trim(),
        position: positionInput.value.trim(),
        email: emailInput.value.trim(),
        address: addressInput.value.trim(),
        startDate: startDateInput.value,
        supervisor: supervisorInput.value.trim(),
        phone: phoneInput.value.trim(),
        salary: parseFloat(salaryInput.value),
        endDate: endDateInput.value
    };

    if (editingIndex !== null) {
        employees[editingIndex] = employee;
        editingIndex = null;
    } else {
        employees.push(employee);
    }

    form.reset();
    renderEmployees();
});

// แสดงข้อมูลพนักงานในตาราง
function renderEmployees() {
    employeeList.innerHTML = "";

    employees.forEach((emp, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.position}</td>
      <td>${emp.email}</td>
      <td>${emp.address}</td>
      <td>${formatDate(emp.startDate)}</td>
      <td>${emp.supervisor}</td>
      <td>${emp.phone}</td>
      <td>${formatCurrency(emp.salary)}</td>
      <td>${emp.endDate ? formatDate(emp.endDate) : "-"}</td>
      <td>
        <button class="edit-btn" onclick="editEmployee(${index})">แก้ไข</button>
        <button class="delete-btn" onclick="deleteEmployee(${index})">ลบ</button>
      </td>
    `;

        employeeList.appendChild(row);
    });
}

// โหลดข้อมูลลงฟอร์มเพื่อแก้ไข
function editEmployee(index) {
    const emp = employees[index];
    nameInput.value = emp.name;
    positionInput.value = emp.position;
    emailInput.value = emp.email;
    addressInput.value = emp.address;
    startDateInput.value = emp.startDate;
    supervisorInput.value = emp.supervisor;
    phoneInput.value = emp.phone;
    salaryInput.value = emp.salary;
    endDateInput.value = emp.endDate;

    editingIndex = index;
}

// ลบข้อมูลพนักงาน
function deleteEmployee(index) {
    const confirmDelete = confirm("คุณต้องการลบข้อมูลพนักงานนี้ใช่หรือไม่?");
    if (confirmDelete) {
        employees.splice(index, 1);
        renderEmployees();
    }
}

// ฟอร์แมตวันที่ให้อ่านง่าย
function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('th-TH', options);
}

// ฟอร์แมตเงินเดือนเป็นสกุลบาท
function formatCurrency(amount) {
    return new Intl.NumberFormat('th-TH', {
        style: 'currency',
        currency: 'THB'
    }).format(amount);
}