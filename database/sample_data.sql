-- =====================================================================
--  Sample employee records for demonstration.
--  Run AFTER the application has started once (or after schema.sql).
--  Run it only once, otherwise you will get duplicate rows.
-- =====================================================================
USE employee_db;

INSERT INTO Employee (EmpName, DoJ, Gender, Bsalary) VALUES
('Rahul Bhat',        '2016-05-30', 'Male',   105000.00),
('Divya Shetty',      '2017-01-09', 'Female',  98000.00),
('Aditya Kulkarni',   '2018-11-05', 'Male',    91000.00),
('Ananya Rao',        '2019-06-10', 'Female',  72000.00),
('Meera Iyer',        '2020-08-24', 'Female',  64500.50),
('Arjun Nair',        '2021-02-15', 'Male',    58000.00),
('Priya Sharma',      '2022-03-10', 'Female',  52000.00),
('Vikram Pai',        '2022-12-01', 'Male',    45500.00),
('Rohan Das',         '2023-01-20', 'Male',    38000.00),
('Aisha Khan',        '2023-07-17', 'Female',  41000.00),
('Sneha Hegde',       '2024-09-01', 'Female',  48000.00),
('Karan Mehta',       '2025-04-14', 'Male',    33000.00);

SELECT * FROM Employee;
