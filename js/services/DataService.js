import Employee from "../api/EmployeeAPI.js";

export default class DataService {
  constructor(api, collection) {
    this.api = api;
    this.collection = collection;
  }

  async loadEmployees() {
    const rawData = await this.api.fetchEmployees(); // 👈 API CALL
    const employees = rawData.map(user => new Employee(user));
    this.collection.setEmployees(employees);
    return employees;
  }
}
