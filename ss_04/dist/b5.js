"use strict";
function printStaff(staff) {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employee} - Phòng: ${staff.department}`);
}
const staff = {
    name: "Chiến",
    age: 20,
    employee: "EMP001",
    department: "Kế toán",
};
printStaff(staff);
