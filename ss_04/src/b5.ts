interface person{
    name: string;
    age: number;
}

interface Employee{
    employee: string;
    department: string;
}

type StaffMember = person & Employee;

function printStaff(staff: StaffMember):void{
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employee} - Phòng: ${staff.department}`);
}

const staff: StaffMember = {
    name: "Chiến",
    age: 20,
    employee: "EMP001",
    department: "Kế toán", 
}

printStaff(staff);