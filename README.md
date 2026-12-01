# Employee Management System

A web-based Employee Management System developed using **Java, Spring Boot, and MySQL**. The application provides a simple interface to manage employee records and generate employee reports.

## Features

- Dashboard displaying employee statistics
- View all employee records
- Add new employees
- Update employee information
- View employee details
- Delete employee records
- Search employees using name prefix
- Generate employee experience reports
- Generate employee salary reports
- Store employee information in a MySQL database

## Screenshots

### 1. Dashboard
![Dashboard](Dashboard.png)

### 2. Employee List
![Employee List](Employee%20List.png)

### 3. Add Employee
![Add Employee](Add%20Employee.png)

### 4. Update Employee
![Update Employee](Update%20Employee.png)

### 5. Delete Employee
![Delete Employee](Delete%20Employee.png)

### 6. Name Prefix Search Report
![Name Prefix Search Report](Report%20by%20Name.png)

### 7. Experience Report
![Experience Report](Report%20by%20Experience.png)

### 8. Salary Report
![Salary Report](Report%20by%20Salary.png)

9.DEmo
![![Add Employee](Add%20Employee.png)
## Technologies Used

- **Backend:** Java 21, Spring Boot
- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5
- **Database:** MySQL 8.0
- **ORM:** Spring Data JPA
- **Build Tool:** Apache Maven
- **IDE:** Visual Studio Code

## Project Structure

```text
Employee_Management_System/
│
├── database/       # Database files
├── docs/           # Project documentation
├── screenshots/    # Application screenshots (if applicable)
├── src/            # Application source code
├── .gitignore
├── pom.xml
└── README.md
```

## Prerequisites

Make sure the following software is installed:

- Java JDK 21
- MySQL 8.0
- Apache Maven 3.9 or later
- Visual Studio Code or any Java-compatible IDE

## Database Setup

1. Start the MySQL server.
2. Open MySQL Workbench or MySQL Command Line.
3. Create the project database:

```sql
CREATE DATABASE employee_db;
```

4. If the project contains SQL schema or sample-data files in the `database/` directory, execute them in MySQL to create the required tables and insert sample records.

## Application Configuration

Open:

`src/main/resources/application.properties`

Configure the MySQL connection details.

The project uses environment variables for database credentials:

```properties
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
```

For PowerShell, set your database credentials before starting the application:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Replace the values with your own MySQL credentials. Do not upload your actual database password to GitHub.

Make sure the database name in the datasource URL in `application.properties` matches the database created above.

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/ABHISHEK-GD/Employee-Management-System.git
```

2. Navigate to the project directory containing `pom.xml`:

```bash
cd Employee-Management-System
```

3. Set your MySQL environment variables as explained in the configuration section.

4. Run the Spring Boot application:

```bash
mvn spring-boot:run
```

5. Open your browser and visit:

```text
http://localhost:8080
```

## API Endpoints

**Base URL:** `/api/v1/employees`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/employees` | Retrieve all employees |
| GET | `/api/v1/employees/{id}` | Retrieve an employee by ID |
| POST | `/api/v1/employees` | Add a new employee |
| PUT | `/api/v1/employees/{id}` | Update employee details |
| DELETE | `/api/v1/employees/{id}` | Delete an employee |
| GET | `/api/v1/employees/reports/prefix?letter=A` | Generate name prefix report |
| GET | `/api/v1/employees/reports/experience?years=5` | Generate experience report |
| GET | `/api/v1/employees/reports/salary?minSalary=30000` | Generate salary report |

## Author

**Abhishek G D**

- GitHub: [ABHISHEK-GD](https://github.com/ABHISHEK-GD)
- Project Repository: [Employee Management System](https://github.com/ABHISHEK-GD/Employee-Management-System)

---

*Developed as a college mini-project.*
