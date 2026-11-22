package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.EmployeeDTO;

import java.math.BigDecimal;
import java.util.List;

/**
 * SERVICE INTERFACE = the list of business operations the application offers.
 * The controller only knows this interface, not the implementation.
 */
public interface EmployeeService {

    EmployeeDTO addEmployee(EmployeeDTO employeeDTO);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO getEmployeeById(Integer empNo);

    EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO employeeDTO);

    void deleteEmployee(Integer empNo);

    /** Report 1: employees whose name starts with the given letter (ignoring case). */
    List<EmployeeDTO> getEmployeesByNamePrefix(String letter);

    /** Report 2: employees who joined more than the given number of years ago. */
    List<EmployeeDTO> getEmployeesByExperience(Integer years);

    /** Report 3: employees whose basic salary is greater than or equal to minSalary. */
    List<EmployeeDTO> getEmployeesBySalary(BigDecimal minSalary);
}
