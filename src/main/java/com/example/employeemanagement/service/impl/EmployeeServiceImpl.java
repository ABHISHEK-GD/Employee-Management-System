package com.example.employeemanagement.service.impl;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.exception.InvalidInputException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.repository.EmployeeRepository;
import com.example.employeemanagement.service.EmployeeService;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

/**
 * SERVICE IMPLEMENTATION = the business logic layer.
 * Validation of report parameters, the experience-date calculation and the
 * conversion between Entity and DTO all live here.
 */
@Service
public class EmployeeServiceImpl implements EmployeeService {

    private static final int MAX_YEARS = 100;

    private final EmployeeRepository employeeRepository;

    // Constructor injection: Spring passes the repository in automatically.
    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    // ------------------------------------------------------------------
    //  CRUD
    // ------------------------------------------------------------------

    @Override
    @Transactional
    public EmployeeDTO addEmployee(EmployeeDTO dto) {
        Employee employee = new Employee();
        copyDtoToEntity(dto, employee);
        return toDto(employeeRepository.save(employee));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getAllEmployees() {
        return employeeRepository.findAll(Sort.by("empNo")).stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeById(Integer empNo) {
        return toDto(findOrThrow(empNo));
    }

    @Override
    @Transactional
    public EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto) {
        Employee existing = findOrThrow(empNo);   // 404 if the ID does not exist
        copyDtoToEntity(dto, existing);
        return toDto(employeeRepository.save(existing));
    }

    @Override
    @Transactional
    public void deleteEmployee(Integer empNo) {
        Employee existing = findOrThrow(empNo);   // 404 if the ID does not exist
        employeeRepository.delete(existing);
    }

    // ------------------------------------------------------------------
    //  REPORTS
    // ------------------------------------------------------------------

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getEmployeesByNamePrefix(String letter) {
        if (letter == null || !letter.trim().matches("[A-Za-z]")) {
            throw new InvalidInputException("Parameter 'letter' must be a single letter (A-Z)");
        }
        return toSortedDtoList(employeeRepository.findByEmpNameStartingWithIgnoreCase(letter.trim()));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getEmployeesByExperience(Integer years) {
        if (years == null || years < 0 || years > MAX_YEARS) {
            throw new InvalidInputException("Parameter 'years' must be a whole number between 0 and " + MAX_YEARS);
        }
        // College formula: cutoffDate = today minus the required number of years.
        // Employees who joined BEFORE the cutoff date have at least that much experience.
        LocalDate cutoffDate = LocalDate.now().minusYears(years);
        return toSortedDtoList(employeeRepository.findByDojBefore(cutoffDate));
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getEmployeesBySalary(BigDecimal minSalary) {
        if (minSalary == null || minSalary.signum() < 0) {
            throw new InvalidInputException("Parameter 'minSalary' must be zero or a positive number");
        }
        return toSortedDtoList(employeeRepository.findByBsalaryGreaterThanEqual(minSalary));
    }

    // ------------------------------------------------------------------
    //  Helpers
    // ------------------------------------------------------------------

    private Employee findOrThrow(Integer empNo) {
        return employeeRepository.findById(empNo)
                .orElseThrow(() -> new ResourceNotFoundException("Employee with Empno " + empNo + " was not found"));
    }

    private void copyDtoToEntity(EmployeeDTO dto, Employee employee) {
        employee.setEmpName(dto.getEmpName().trim());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());
    }

    private EmployeeDTO toDto(Employee employee) {
        return new EmployeeDTO(
                employee.getEmpNo(),
                employee.getEmpName(),
                employee.getDoj(),
                employee.getGender(),
                employee.getBsalary());
    }

    private List<EmployeeDTO> toSortedDtoList(List<Employee> employees) {
        return employees.stream()
                .sorted(Comparator.comparing(Employee::getEmpNo))
                .map(this::toDto)
                .toList();
    }
}
