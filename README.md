# Employee Management System

A web-based Employee Management System developed using **Java, Spring Boot, and MySQL**. The application helps manage employee records through a simple and user-friendly interface.

## Features

- Dashboard to view employee management information
- View the complete employee list
- Add new employee records
- Update existing employee information
- View detailed employee information
- Search employees using name prefix
- Generate employee experience reports
- Generate employee salary reports
- Store employee data in a MySQL database

## Screenshots

### 1. Dashboard
[![Dashboard](screenshots/dashboard.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/edc66c2e7b47ca152ac9d9862f18a055e3f3e945/Dashboard.png)

### 2. Employee List
[![Employee List](screenshots/employee-list.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/edc66c2e7b47ca152ac9d9862f18a055e3f3e945/Employee%20List.png)

### 3. Add Employee
[![Add Employee](screenshots/add-employee.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/edc66c2e7b47ca152ac9d9862f18a055e3f3e945/Add%20Employee.png)

### 4. Update Employee
[![Update Employee](screenshots/update-employee.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/bcb074cd492ce769b2e567a27f82ce631360c85e/Update%20Employee.png)

### 5. Delete Employee
[![Employee Details](screenshots/employee-details.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/edc66c2e7b47ca152ac9d9862f18a055e3f3e945/Delete%20Employee.png)

### 6. Name Prefix Search Report
[![Name Prefix Search Report](screenshots/name-prefix-search.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/bcb074cd492ce769b2e567a27f82ce631360c85e/Report%20by%20Name.png)

### 7. Experience Report
[![Experience Report](screenshots/experience-report.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/bcb074cd492ce769b2e567a27f82ce631360c85e/Report%20by%20Experience.png)

### 8. Salary Report
[![Salary Report](screenshots/salary-report.png)](https://github.com/ABHISHEK-GD/Employee-Management-System/blob/bcb074cd492ce769b2e567a27f82ce631360c85e/Report%20by%20Salary.png)


## Technologies Used

- **Backend:** Java 21, Spring Boot
- **Frontend:** HTML, CSS, JavaScript, Bootstrap 5
- **Database:** MySQL 8.0
- **Build Tool:** Apache Maven
- **IDE:** Visual Studio Code

## Project Structure

```text
Employee_Management_System/
│
├── database/       # Database files
├── docs/           # Project documentation
├── screenshots/    # Application screenshots
├── src/            # Application source code
├── .gitignore
├── pom.xml
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Java JDK 21
- MySQL 8.0
- Apache Maven 3.9+
- Visual Studio Code or any Java IDE

## Database Setup

1. Start your MySQL server.
2. Open MySQL Workbench or MySQL Command Line.
3. Create the project database:

```sql
CREATE DATABASE employee_management;
```

4. If the project includes a database SQL file, execute it to create the required tables.

## Configuration

Open `src/main/resources/application.properties`.

Configure your MySQL credentials using environment variables:

```properties
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
```

Set the environment variables in PowerShell before running the application:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Replace the values with your MySQL credentials. Keep your actual database password private.

## How to Run

1. Clone the repository:

```bash
git clone https://github.com/ABHISHEK-GD/Employee-Management-System.git
```

2. Open the project folder:

```bash
cd Employee-Management-System
```

3. Run the application using Maven:

```bash
mvn spring-boot:run
```

4. Open your browser and visit:

```text
http://localhost:8080
```
API Endpoints

Base URL: /api/v1/employees

HTTP Method

Endpoint

Description

GET

/api/v1/employees

Retrieve all employees

GET

/api/v1/employees/{id}

Retrieve an employee by ID

POST

/api/v1/employees

Add a new employee

PUT

/api/v1/employees/{id}

Update employee details

DELETE

/api/v1/employees/{id}

Delete an employee

GET

/api/v1/employees/reports/prefix?letter=A

Generate name prefix report

GET

/api/v1/employees/reports/experience?years=5

Generate experience report

GET

/api/v1/employees/reports/salary?minSalary=30000

Generate salary report

## Author

**Abhishek G D**

GitHub: [ABHISHEK-GD](https://github.com/ABHISHEK-GD)

---

*Developed as a college mini-project.*
