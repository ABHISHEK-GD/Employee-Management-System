# Employee Management System

A Spring Boot mini project with a four-layer REST backend, a MySQL database and a Bootstrap 5 dashboard.
It implements the college specification ("Specifications of Mini Projects in SB", project 1).

- Backend: Java, Spring Boot, Spring Web, Spring Data JPA, Hibernate, Bean Validation
- Database: MySQL
- Frontend: HTML5, CSS3, Bootstrap 5, vanilla JavaScript (Fetch API)
- Build tool: Maven

The frontend lives inside the Spring Boot project, so **one command starts everything** and you open one address: <http://localhost:8080>.

---

## Contents

1. [Versions used](#1-versions-used)
2. [What is inside the project](#2-what-is-inside-the-project)
3. [Spring Boot basics in plain words](#3-spring-boot-basics-in-plain-words)
4. [Step 1: Install the software](#4-step-1-install-the-software-windows)
5. [Step 2: Open the project](#5-step-2-open-the-project)
6. [Step 3: Create the MySQL database](#6-step-3-create-the-mysql-database)
7. [Step 4: Set your MySQL username and password](#7-step-4-set-your-mysql-username-and-password)
8. [Step 5: Run the application](#8-step-5-run-the-application)
9. [Step 6: Open it in the browser](#9-step-6-open-it-in-the-browser)
10. [Step 7: Test every feature](#10-step-7-test-every-feature)
11. [Specification checklist](#11-specification-checklist)
12. [Common errors and solutions](#12-common-errors-and-solutions)
13. [Submission checklist](#13-submission-checklist-git-and-screenshots)

API details (request and response examples) are in [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md).

---

## 1. Versions used

| Item | Version | Why |
|---|---|---|
| Java (JDK) | **17 or newer** (17 and 21 both work) | Spring Boot 3 needs at least Java 17 |
| Spring Boot | **3.5.0** | A stable Spring Boot 3 release. It brings matching versions of Spring Web, Spring Data JPA, Hibernate 6 and Bean Validation, so you do not pick them one by one |
| MySQL | **8.0 or newer** | Common, free, works with the bundled driver |
| MySQL driver | `mysql-connector-j` (version chosen by Spring Boot) | Lets Java talk to MySQL |
| Maven | 3.9 or newer (or use the one built into your IDE) | Downloads libraries and builds the project |
| Bootstrap | 5.3.3 (loaded from a CDN) | Required by the specification |

> The Spring Boot version is set in one place: the `<parent>` block in `pom.xml`.

---

## 2. What is inside the project

```
Employee_Management_System/
├── pom.xml                         Maven file: lists the libraries (dependencies) the project needs
├── README.md                       This guide
├── docs/
│   └── API_DOCUMENTATION.md        Every endpoint with examples
├── database/
│   ├── schema.sql                  Creates the database and the Employee table
│   └── sample_data.sql             12 sample employees for your demo
└── src/main/
    ├── java/com/example/employeemanagement/
    │   ├── EmployeeManagementApplication.java   The main() method that starts everything
    │   ├── controller/EmployeeController.java   Layer 1: receives HTTP requests (REST API)
    │   ├── service/EmployeeService.java         Layer 2: list of business operations (interface)
    │   ├── service/impl/EmployeeServiceImpl.java Layer 2: the business logic itself
    │   ├── repository/EmployeeRepository.java  Layer 3: talks to the database
    │   ├── entity/Employee.java                 Java class that maps to the MySQL table
    │   ├── dto/EmployeeDTO.java                 The JSON shape sent to and from the browser
    │   └── exception/                           Error handling (404, 400 ...) in clean JSON
    └── resources/
        ├── application.properties   Database connection and other settings
        └── static/                  The frontend. Spring Boot serves these files directly
            ├── index.html
            ├── css/style.css
            └── js/app.js
```

The four layers requested by the college:

```
Browser (index.html + app.js)
   │  JSON over HTTP  (fetch)
   ▼
1. Presentation   EmployeeController     @RestController
   ▼
2. Business logic EmployeeService(Impl)  @Service
   ▼
3. Persistence    EmployeeRepository     Spring Data JPA
   ▼
4. Database       MySQL table Employee
```

---

## 3. Spring Boot basics in plain words

**Spring Boot**: a framework that takes care of the boring setup. It starts a web server (Tomcat) inside your program, creates your objects, and connects them to each other. You only write your own classes.

**REST API**: a way for programs to talk over HTTP. The browser sends a request such as `GET /api/v1/employees` and the server replies with data in JSON format (a text format like `{"empName": "Priya"}`). The HTTP *method* says what to do: `POST` = create, `GET` = read, `PUT` = update, `DELETE` = delete. The reply also has a *status code*: `200` OK, `201` Created, `204` No Content, `400` Bad Request (your input is wrong), `404` Not Found.

**Entity** (`Employee.java`): a normal Java class marked with `@Entity`. One object = one row in the database table. Each field is a column. `@Id` marks the primary key and `@GeneratedValue` makes MySQL generate it (AUTO_INCREMENT).

**DTO** (`EmployeeDTO.java`): "Data Transfer Object". It is the shape of the JSON that travels between browser and server. We keep it separate from the Entity so the database structure and the API can change independently. The validation rules (`@NotBlank`, `@PastOrPresent`, `@DecimalMin`) are on it.

**Repository** (`EmployeeRepository.java`): an *interface* that extends `JpaRepository`. Spring writes the code for `save`, `findById`, `findAll`, `delete` automatically. For the reports you only declare a method name, for example `findByDojBefore(LocalDate cutoffDate)`, and Spring turns the name into the SQL `WHERE DoJ < ?`.

**Service** (`EmployeeServiceImpl.java`): the business logic. It checks report parameters, calculates the experience cut-off date, converts Entity ↔ DTO, and throws a "not found" error when an employee does not exist.

**Controller** (`EmployeeController.java`): receives the HTTP request, calls the service, and returns the response with the right status code.

**Dependency injection / constructor injection**: look at the constructors. The controller asks for an `EmployeeService`, the service asks for an `EmployeeRepository`. You never write `new EmployeeRepository()`. Spring creates the objects and passes them in.

**How Java connects to MySQL**: `application.properties` holds the database URL, username and password. At start-up Spring Boot opens a connection using the MySQL driver. **Hibernate** (the JPA implementation) then reads your `@Entity` class and, because of `ddl-auto=update`, creates the `Employee` table if it does not exist. Every `save()` / `findAll()` call is turned into SQL by Hibernate (you can see the SQL in the console because of `show-sql=true`).

**How the frontend talks to the backend**: `js/app.js` calls `fetch("/api/v1/employees")`. Because the page itself is served by the same Spring Boot application, the address is relative and there are no cross-origin problems. The JavaScript receives JSON, builds the table rows, and calculates the dashboard statistics from that data.

---

## 4. Step 1: Install the software (Windows)

1. **JDK 17 or newer.** Download "Eclipse Temurin JDK 17" (or 21) from <https://adoptium.net> and install it. Tick *"Set JAVA_HOME variable"* in the installer.
   Check: open **Command Prompt** and run `java -version`. It must print 17 or higher.
2. **MySQL Community Server 8.x** and **MySQL Workbench** from <https://dev.mysql.com/downloads/installer/>. During setup you choose a password for the `root` user. **Remember it.** Keep the default port `3306`.
3. **An IDE** (pick one): IntelliJ IDEA Community, Eclipse (Spring Tools), or VS Code with the "Extension Pack for Java" and "Spring Boot Extension Pack". IntelliJ and Eclipse include Maven, so you do not need to install Maven separately.
4. **(Optional) Maven** from <https://maven.apache.org/download.cgi> if you want to run from Command Prompt. Add its `bin` folder to `PATH`. Check with `mvn -version`.
5. A modern browser (Chrome, Edge, Firefox).

> **Internet note.** `index.html` loads Bootstrap, Bootstrap Icons and the font from a CDN. The computer needs internet access the first time you open the page. Maven also needs internet the first time to download libraries.

---

## 5. Step 2: Open the project

1. Unzip `Employee_Management_System.zip` somewhere simple, for example `C:\Projects\`. Avoid folders with unusual characters.
2. **IntelliJ:** *File → Open* → select the `Employee_Management_System` folder (the one containing `pom.xml`) → *Open as Project*. Wait until the bottom bar finishes "Resolving dependencies".
   **Eclipse:** *File → Import → Maven → Existing Maven Projects* → select the folder.
   **VS Code:** *File → Open Folder* and let the Java extensions import the Maven project.

---

## 6. Step 3: Create the MySQL database

**Option A (easiest):** do nothing. The connection URL contains `createDatabaseIfNotExist=true`, so MySQL creates `employee_db` and Hibernate creates the `Employee` table when you start the app. Just make sure MySQL is running.

**Option B (shows the schema to your teacher):**

1. Open **MySQL Workbench** and connect to your local server.
2. *File → Open SQL Script…* → choose `database/schema.sql` → click the lightning-bolt button (Execute).
3. Check on the left (*Schemas → employee_db → Tables*) that the `Employee` table exists.

**Sample data (optional):** run `database/sample_data.sql` the same way **once**. It inserts 12 employees. (Run it only once, otherwise you get duplicates.) You can also simply add employees from the web page.

The table created is:

| Column | Type | Constraint |
|---|---|---|
| Empno | INT | Primary key, auto increment |
| EmpName | VARCHAR(100) | NOT NULL |
| DoJ | DATE | NOT NULL |
| Gender | VARCHAR(10) | NOT NULL |
| Bsalary | DECIMAL(10,2) | NOT NULL |

---

## 7. Step 4: Set your MySQL username and password

Open `src/main/resources/application.properties` and find:

```properties
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:root}
```

The text after the colon is the default. **Replace `root` after `DB_PASSWORD:` with your own MySQL password**, for example:

```properties
spring.datasource.password=${DB_PASSWORD:MySecret123}
```

If your MySQL username is not `root`, change the username default as well. If MySQL runs on a different port, change `3306` in `spring.datasource.url`.

*Alternative (no file editing):* in Command Prompt set variables before running:

```bat
set DB_USERNAME=root
set DB_PASSWORD=MySecret123
```

Never share the password in screenshots or on GitHub: when you submit to Git, replace it with a placeholder.

---

## 8. Step 5: Run the application

**In the IDE (recommended):** open `EmployeeManagementApplication.java` and press the green **Run** triangle next to `main`.

**From Command Prompt** (needs Maven installed), inside the project folder:

```bat
mvn spring-boot:run
```

Success looks like this at the end of the console:

```
Tomcat started on port 8080 (http)
Started EmployeeManagementApplication in 4.5 seconds
```

You will also see a line like `create table Employee (...)` the first time. That is Hibernate creating the table.

To stop the application press **Ctrl + C** (or the red stop square in the IDE).

To build a runnable JAR instead: `mvn clean package`, then `java -jar target/employee-management-1.0.0.jar`.

---

## 9. Step 6: Open it in the browser

Go to **<http://localhost:8080>**. You should see the dashboard, with the green dot "Connected to database" at the bottom-left of the sidebar.

---

## 10. Step 7: Test every feature

Do these in order. Tick each one.

| # | What to do | Expected result |
|---|---|---|
| 1 | Open **Dashboard** | 4 cards: Total, Average basic salary, Male, Female. Numbers match your database (no hard-coded values) |
| 2 | **Add Employee** → click *Save employee* with empty fields | Red messages under each field. Nothing is saved |
| 3 | Enter a name, a future joining date | "Date of joining cannot be in the future" |
| 4 | Enter salary `0` | "Basic salary must be greater than zero" |
| 5 | Fill the form correctly → *Save employee* | Green message, you land on **All Employees**, the new row is there (POST, status 201) |
| 6 | Click the **eye** icon on a row | A popup shows the details and years of service |
| 7 | Click the **pencil** icon | Form opens already filled. Change the salary → *Update employee* (PUT, status 200). The table shows the new value |
| 8 | Click the **trash** icon | A confirmation popup. *Delete employee* removes the row (DELETE, status 204) |
| 9 | Type in the **search** box | The table filters while you type |
| 10 | Click **Refresh** | Records are reloaded from MySQL |
| 11 | **Reports → Name prefix search**: type `A` → *Generate report* | Only employees whose names start with A or a |
| 12 | **Reports → Experience report**: type `3` → *Generate report* | Employees who joined before (today minus 3 years) |
| 13 | **Reports → Salary report**: type `50000` → *Generate report* | Employees earning 50000 or more |
| 14 | Type `9` in the letter box, `-1` in years | Validation message instead of a report |
| 15 | Click **Clear filters** | Inputs and results are cleared |
| 16 | Resize the browser narrow | Sidebar becomes a menu button, layout stays usable |

**Testing the API without the web page** (optional). In Command Prompt use `curl.exe` (or use Postman / the browser address bar for GET requests):

```bat
curl.exe http://localhost:8080/api/v1/employees
curl.exe "http://localhost:8080/api/v1/employees/reports/prefix?letter=A"
curl.exe "http://localhost:8080/api/v1/employees/reports/experience?years=3"
curl.exe "http://localhost:8080/api/v1/employees/reports/salary?minSalary=30000"
curl.exe http://localhost:8080/api/v1/employees/9999
```

The last one must return status 404. For POST/PUT in Postman choose *Body → raw → JSON* and use the samples in `docs/API_DOCUMENTATION.md`.

---

## 11. Specification checklist

How each requirement of the two college PDFs is implemented:

| Requirement | Where |
|---|---|
| MySQL table `Employee` with Empno, EmpName, DoJ, Gender, Bsalary | `entity/Employee.java`, `database/schema.sql` |
| `@Entity` with `@NotBlank`, `@PastOrPresent`, `@DecimalMin` | `entity/Employee.java` and `dto/EmployeeDTO.java` |
| `EmployeeRepository extends JpaRepository` with the 3 query signatures | `repository/EmployeeRepository.java` |
| Service interface + implementation, validations, cutoff = `LocalDate.now().minusYears(years)` | `service/EmployeeService.java`, `service/impl/EmployeeServiceImpl.java` |
| REST controller, CRUD, status 201 / 200 / 200 / 204 | `controller/EmployeeController.java` |
| Report endpoints `/reports/prefix`, `/reports/experience`, `/reports/salary` | `controller/EmployeeController.java` |
| 400 and 404 handling with JSON messages | `exception/GlobalExceptionHandler.java` |
| Frontend in `static/` (`index.html`, `css/style.css`, `js/app.js`), Bootstrap 5, Fetch API | `src/main/resources/static/` |
| URLSearchParams for report queries, 204 handled without parsing JSON | `js/app.js` (`api.report`, `request`) |
| Table with edit, delete, delete confirmation, search, report controls, responsive layout | `index.html`, `js/app.js` |
| Client-side and server-side validation | `js/app.js` (`validateForm`) and DTO annotations |
| API documentation, startup instructions | `docs/API_DOCUMENTATION.md`, this README |

**Two decisions to know about**

1. **ID type.** One PDF line says `JpaRepository<Employee, Long>`, but the same PDFs say `Empno` is `INT` and tell you to *"align the ID type consistently across Entity, DTO, and Repository"*. Therefore everything uses `Integer` (Entity `Integer empNo`, DTO `Integer empNo`, `JpaRepository<Employee, Integer>`).
2. **Experience report.** The report follows the PDF exactly: `cutoffDate = LocalDate.now().minusYears(years)` and `findByDojBefore(cutoffDate)`. "Before" is strict, so a person who joined exactly 3 years ago *today* is not included until tomorrow.

---

## 12. Common errors and solutions

| Error message (or symptom) | Cause | Solution |
|---|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong MySQL password or username | Fix step 4. Test the same password in MySQL Workbench |
| `Communications link failure` / `Connection refused` | MySQL is not running or wrong port | Press `Win + R` → `services.msc` → start **MySQL80**. Check the port in the URL |
| `Unknown database 'employee_db'` | `createDatabaseIfNotExist=true` was removed from the URL | Run `database/schema.sql`, or restore the URL from this project |
| `Port 8080 was already in use` | Another program uses 8080 | Change `server.port=8081` in `application.properties` and open `localhost:8081` |
| `invalid target release: 17` or `release version 17 not supported` | JDK older than 17 | Install JDK 17+ and set the project/IDE SDK to it |
| `'mvn' is not recognized` | Maven is not installed or not on PATH | Run from the IDE instead, or install Maven and add it to PATH |
| `JAVA_HOME is not defined correctly` | JAVA_HOME missing | Reinstall the JDK with "Set JAVA_HOME" ticked, or set it in Environment Variables |
| Maven cannot download dependencies / `Could not transfer artifact` | No internet or proxy | Connect to the internet, then in IDE: Maven → Reload project |
| `Public Key Retrieval is not allowed` | MySQL 8 authentication | Already handled by `allowPublicKeyRetrieval=true` in the URL; keep it |
| `The server time zone value ... is unrecognized` | JDBC time zone | Already handled by `serverTimezone=Asia/Kolkata` in the URL; keep it |
| Page shows "Whitelabel Error Page" at `/` | `index.html` is not in `src/main/resources/static/` | Check the folder structure from section 2 |
| Page has no styling or icons | No internet, so the CDN could not load Bootstrap | Connect to the internet and press Ctrl + F5. For an offline lab, download the Bootstrap 5 CSS/JS and Bootstrap Icons files into `static/vendor/` and change the `<link>`/`<script>` addresses in `index.html` |
| Dashboard shows "Server unreachable" | Application stopped or database problem | Look at the console for the real error, fix it, then click *Try again* |
| `400` with "dates must be yyyy-MM-dd" | Wrong date format in an API call | Send dates like `2024-09-01` |
| `Table 'employee_db.employee' doesn't exist` (Linux/Mac only) | MySQL table names are case-sensitive there | Keep `PhysicalNamingStrategyStandardImpl` in `application.properties` and use the table name `Employee` exactly |
| Duplicate employees | `sample_data.sql` was run twice | In Workbench run `DELETE FROM Employee;` then run the sample script once |
| Changes to Java files are not visible | App was not restarted | Stop and run again |

When something fails, **read the first red `ERROR` / `Caused by:` line in the console**. It almost always names the real problem.

---

## 13. Submission checklist (Git and screenshots)

The college asks for a clean Git repository, meaningful commits, API documentation and screenshots.

```bat
git init
git add .
git commit -m "Add Employee Management System: entity, repository, service, controller"
```

Before pushing to GitHub, replace your real MySQL password in `application.properties` with a placeholder.

Take screenshots of:

1. The dashboard with statistics.
2. The employee table, the add form (with a validation message), and the edit form.
3. The delete confirmation dialog.
4. Each of the three reports with results.
5. The `Employee` table in MySQL Workbench (`SELECT * FROM Employee;`).
6. The console showing the application started.
7. An API call in Postman or the browser (for example the prefix report) showing JSON.
