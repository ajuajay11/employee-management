export default class TableComponent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
    }

    render(employees) {
        let html = `
            <table border="1" cellpadding="8">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Department</th>
                    </tr>
                </thead>
                <tbody>
        `;

        employees.forEach(emp => {
            html += `
                <tr>
                    <td>${emp.name}</td>
                    <td>${emp.email}</td>
                    <td>${emp.role}</td>
                    <td>${emp.department}</td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        this.container.innerHTML = html;
    }
}
