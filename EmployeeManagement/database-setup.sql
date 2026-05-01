-- =============================================================
-- Employee Management System - Database Setup Script
-- SQL Server 2019+ / Azure SQL
-- =============================================================

-- Create Database (run as admin)
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'EmployeeManagementDb')
BEGIN
    CREATE DATABASE EmployeeManagementDb;
    PRINT 'Database created successfully.';
END
GO

USE EmployeeManagementDb;
GO

-- =============================================================
-- Create Employees Table
-- =============================================================
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Employees' AND xtype='U')
BEGIN
    CREATE TABLE Employees (
        Id              INT            IDENTITY(1,1) PRIMARY KEY,
        FirstName       NVARCHAR(100)  NOT NULL,
        LastName        NVARCHAR(100)  NOT NULL,
        Email           NVARCHAR(150)  NOT NULL UNIQUE,
        PhoneNumber     NVARCHAR(20)   NULL,
        Department      NVARCHAR(100)  NOT NULL,
        Position        NVARCHAR(100)  NOT NULL,
        Salary          DECIMAL(18,2)  NOT NULL DEFAULT 0,
        DateOfJoining   DATETIME2      NOT NULL,
        DateOfBirth     DATETIME2      NULL,
        Address         NVARCHAR(200)  NULL,
        City            NVARCHAR(50)   NULL,
        State           NVARCHAR(50)   NULL,
        ZipCode         NVARCHAR(10)   NULL,
        IsActive        BIT            NOT NULL DEFAULT 1,
        Gender          NVARCHAR(10)   NOT NULL,
        ProfileImageUrl NVARCHAR(500)  NULL,
        CreatedAt       DATETIME2      NOT NULL DEFAULT GETUTCDATE(),
        UpdatedAt       DATETIME2      NULL
    );

    -- Indexes
    CREATE INDEX IX_Employees_Department ON Employees(Department);
    CREATE INDEX IX_Employees_IsActive   ON Employees(IsActive);
    CREATE INDEX IX_Employees_CreatedAt  ON Employees(CreatedAt DESC);

    PRINT 'Employees table created.';
END
GO

-- =============================================================
-- Seed Data
-- =============================================================
IF NOT EXISTS (SELECT 1 FROM Employees)
BEGIN
    INSERT INTO Employees (FirstName, LastName, Email, PhoneNumber, Department, Position, Salary, DateOfJoining, DateOfBirth, Address, City, State, ZipCode, IsActive, Gender)
    VALUES
        ('John',     'Smith',    'john.smith@company.com',    '+1-555-0101', 'Engineering',     'Senior Developer',     95000, '2020-03-15', '1990-06-20', '123 Tech Street',  'San Francisco', 'CA', '94105', 1, 'Male'),
        ('Sarah',    'Johnson',  'sarah.johnson@company.com', '+1-555-0102', 'Human Resources', 'HR Manager',           75000, '2019-07-01', '1988-03-12', '456 Oak Avenue',   'New York',      'NY', '10001', 1, 'Female'),
        ('Michael',  'Chen',     'michael.chen@company.com',  '+1-555-0103', 'Finance',         'Financial Analyst',    68000, '2021-01-10', '1992-11-05', '789 Finance Blvd', 'Chicago',       'IL', '60601', 1, 'Male'),
        ('Emily',    'Davis',    'emily.davis@company.com',   '+1-555-0104', 'Marketing',       'Marketing Manager',    72000, '2018-09-20', '1985-07-15', '321 Market Ave',   'Los Angeles',   'CA', '90001', 1, 'Female'),
        ('Robert',   'Wilson',   'robert.wilson@company.com', '+1-555-0105', 'Sales',           'Sales Director',       90000, '2017-04-05', '1980-02-28', '654 Sales Blvd',   'Houston',       'TX', '77001', 1, 'Male'),
        ('Lisa',     'Anderson', 'lisa.anderson@company.com', '+1-555-0106', 'Engineering',     'Full Stack Developer',  80000, '2022-06-01', '1995-09-10', '987 Dev Lane',     'Seattle',       'WA', '98101', 1, 'Female'),
        ('David',    'Martinez', 'david.martinez@company.com','+1-555-0107', 'Operations',      'Operations Manager',   70000, '2019-11-15', '1987-04-22', '147 Ops Street',   'Phoenix',       'AZ', '85001', 1, 'Male'),
        ('Jennifer', 'Taylor',   'jennifer.taylor@company.com','+1-555-0108','IT Support',      'IT Specialist',        58000, '2023-02-20', '1998-12-01', '258 IT Road',      'Denver',        'CO', '80201', 1, 'Female');

    PRINT 'Seed data inserted.';
END
GO

-- =============================================================
-- Useful Queries
-- =============================================================

-- View all employees
-- SELECT * FROM Employees ORDER BY CreatedAt DESC;

-- Count by department
-- SELECT Department, COUNT(*) as EmployeeCount FROM Employees GROUP BY Department ORDER BY EmployeeCount DESC;

-- Active employees by salary range
-- SELECT FirstName + ' ' + LastName as FullName, Department, Position, Salary
-- FROM Employees WHERE IsActive = 1 ORDER BY Salary DESC;

PRINT 'Database setup complete!';
GO
