import { Employee } from "./classes";
import { EmpTable } from "./classes";

const employees = [
    new Employee("Ana","menager",1000);
    new Employee("Petro","IT specialist",1500);
    new Employee("Niko","cashier",800);
]

const table = new EmpTable(employees);
document.body.innerHTML = table.getHtml();