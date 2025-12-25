export default class Employee {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.role = data.username;
        this.department = data.company?.name || "";
    }
}
