export default class EmployeeCollection {
  constructor() {
    this.employees = [];
  }

  setEmployees(list) {
    this.employees = list;
  }

  getAll() {
    return this.employees;
  }

  removeById(id) {
    this.employees = this.employees.filter(e => e.id !== id);
  }

  add(employee) {
    this.employees.push(employee);
  }
}
