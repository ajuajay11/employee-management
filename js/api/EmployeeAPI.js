export default class EmployeeAPI {
    async fetchEmployees() {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        return await response.json();
    }
}
