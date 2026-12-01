package com.example.employeemanagement.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * ENTITY = a Java class that is mapped to a database table.
 * One Employee object = one row in the MySQL table "Employee".
 */
@Entity
@Table(name = "Employee")
public class Employee {

    /** Empno INT PRIMARY KEY AUTO_INCREMENT */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Empno")
    private Integer empNo;

    /** EmpName VARCHAR(100) NOT NULL */
    @NotBlank(message = "Employee name is required")
    @Column(name = "EmpName", nullable = false, length = 100)
    private String empName;

    /** DoJ DATE NOT NULL (Date of Joining) */
    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Date of joining cannot be in the future")
    @Column(name = "DoJ", nullable = false)
    private LocalDate doj;

    /** Gender VARCHAR(10) NOT NULL */
    @NotBlank(message = "Gender is required")
    @Column(name = "Gender", nullable = false, length = 10)
    private String gender;

    /** Bsalary DECIMAL(10,2) NOT NULL (Basic Salary) */
    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Basic salary must be greater than zero")
    @Column(name = "Bsalary", nullable = false, precision = 10, scale = 2)
    private BigDecimal bsalary;

    /** JPA needs an empty constructor. */
    public Employee() {
    }

    public Employee(String empName, LocalDate doj, String gender, BigDecimal bsalary) {
        this.empName = empName;
        this.doj = doj;
        this.gender = gender;
        this.bsalary = bsalary;
    }

    public Integer getEmpNo() {
        return empNo;
    }

    public void setEmpNo(Integer empNo) {
        this.empNo = empNo;
    }

    public String getEmpName() {
        return empName;
    }

    public void setEmpName(String empName) {
        this.empName = empName;
    }

    public LocalDate getDoj() {
        return doj;
    }

    public void setDoj(LocalDate doj) {
        this.doj = doj;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public BigDecimal getBsalary() {
        return bsalary;
    }

    public void setBsalary(BigDecimal bsalary) {
        this.bsalary = bsalary;
    }
}









package com.example.employeemanagement.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * ENTITY = a Java class that is mapped to a database table.
 * One Employee object = one row in the MySQL table "Employee".
 */
@Entity
@Table(name = "Employee")
public class Employee {

    /** Empno INT PRIMARY KEY AUTO_INCREMENT */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Empno")
    private Integer empNo;

    /** EmpName VARCHAR(100) NOT NULL */
    @NotBlank(message = "Employee name is required")
    @Column(name = "EmpName", nullable = false, length = 100)
    private String empName;

    /** DoJ DATE NOT NULL (Date of Joining) */
    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Date of joining cannot be in the future")
    @Column(name = "DoJ", nullable = false)
    private LocalDate doj;

    /** Gender VARCHAR(10) NOT NULL */
    @NotBlank(message = "Gender is required")
    @Column(name = "Gender", nullable = false, length = 10)
    private String gender;

    /** Bsalary DECIMAL(10,2) NOT NULL (Basic Salary) */
    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Basic salary must be greater than zero")
    @Column(name = "Bsalary", nullable = false, precision = 10, scale = 2)
    private BigDecimal bsalary;

    /** JPA needs an empty constructor. */
    public Employee() {
    }

    public Employee(String empName, LocalDate doj, String gender, BigDecimal bsalary) {
        this.empName = empName;
        this.doj = doj;
        this.gender = gender;
        this.bsalary = bsalary;
    }

    public Integer getEmpNo() {
        return empNo;
    }

    public void setEmpNo(Integer empNo) {
        this.empNo = empNo;
    }

    public String getEmpName() {
        return empName;
    }

    public void setEmpName(String empName) {
        this.empName = empName;
    }

    public LocalDate getDoj() {
        return doj;
    }

    public void setDoj(LocalDate doj) {
        this.doj = doj;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public BigDecimal getBsalary() {
        return bsalary;
    }

    public void setBsalary(BigDecimal bsalary) {
        this.bsalary = bsalary;
    }
}
