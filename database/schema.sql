-- =====================================================================
--  Employee Management System - database script (MySQL 8)
--  Run this ONCE in MySQL Workbench (or the mysql command line).
--  NOTE: The application can also create the table by itself
--  (spring.jpa.hibernate.ddl-auto=update), so this script is optional,
--  but it is useful to show your teacher the schema.
-- =====================================================================
CREATE DATABASE IF NOT EXISTS employee_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE employee_db;

CREATE TABLE IF NOT EXISTS Employee (
    Empno   INT           NOT NULL AUTO_INCREMENT,
    EmpName VARCHAR(100)  NOT NULL,
    DoJ     DATE          NOT NULL,
    Gender  VARCHAR(10)   NOT NULL,
    Bsalary DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (Empno)
);
