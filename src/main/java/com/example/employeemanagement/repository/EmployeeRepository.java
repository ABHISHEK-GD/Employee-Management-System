package com.example.employeemanagement.repository;

import com.example.employeemanagement.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

/**
 * REPOSITORY = the persistence layer.
 * By extending JpaRepository we get save(), findById(), findAll(),
 * deleteById() ... for free. The three methods below are "derived queries":
 * Spring reads the method name and writes the SQL for us.
 *
 * The ID type is Integer because Empno is INT in MySQL and Employee.empNo is Integer.
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Integer> {

    /** Report 1: WHERE EmpName LIKE 'letter%' (case-insensitive) */
    List<Employee> findByEmpNameStartingWithIgnoreCase(String letter);

    /** Report 2: WHERE DoJ < cutoffDate */
    List<Employee> findByDojBefore(LocalDate cutoffDate);

    /** Report 3: WHERE Bsalary >= salary */
    List<Employee> findByBsalaryGreaterThanEqual(BigDecimal salary);
}
