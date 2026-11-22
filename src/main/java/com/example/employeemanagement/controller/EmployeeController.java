package com.example.employeemanagement.controller;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

/**
 * CONTROLLER = the presentation layer. It receives HTTP requests from the
 * browser, calls the service and returns the HTTP response (JSON + status).
 */
@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // ---------------- CRUD ----------------

    /** EmpAdd: POST /api/v1/employees  ->  201 Created */
    @PostMapping
    public ResponseEntity<EmployeeDTO> addEmployee(@Valid @RequestBody EmployeeDTO employeeDTO) {
        EmployeeDTO created = employeeService.addEmployee(employeeDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    /** EmpDisplay: GET /api/v1/employees  ->  200 OK */
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {
        return ResponseEntity.ok(employeeService.getAllEmployees());
    }

    /** EmpGetById: GET /api/v1/employees/{empNo}  ->  200 OK or 404 */
    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(@PathVariable("empNo") Integer empNo) {
        return ResponseEntity.ok(employeeService.getEmployeeById(empNo));
    }

    /** EmpUpdate: PUT /api/v1/employees/{empNo}  ->  200 OK or 404 */
    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> updateEmployee(@PathVariable("empNo") Integer empNo,
                                                      @Valid @RequestBody EmployeeDTO employeeDTO) {
        return ResponseEntity.ok(employeeService.updateEmployee(empNo, employeeDTO));
    }

    /** EmpDelete: DELETE /api/v1/employees/{empNo}  ->  204 No Content or 404 */
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable("empNo") Integer empNo) {
        employeeService.deleteEmployee(empNo);
        return ResponseEntity.noContent().build();
    }

    // ---------------- REPORTS ----------------

    /** Report 1: GET /api/v1/employees/reports/prefix?letter=A */
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> reportByPrefix(@RequestParam("letter") String letter) {
        return ResponseEntity.ok(employeeService.getEmployeesByNamePrefix(letter));
    }

    /** Report 2: GET /api/v1/employees/reports/experience?years=3 */
    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> reportByExperience(@RequestParam("years") Integer years) {
        return ResponseEntity.ok(employeeService.getEmployeesByExperience(years));
    }

    /** Report 3: GET /api/v1/employees/reports/salary?minSalary=30000 */
    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> reportBySalary(@RequestParam("minSalary") BigDecimal minSalary) {
        return ResponseEntity.ok(employeeService.getEmployeesBySalary(minSalary));
    }
}
