using EmployeeManagement.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<Employee> Employees { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Employee>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.FirstName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.LastName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(150);
                entity.HasIndex(e => e.Email).IsUnique();
                entity.Property(e => e.Salary).HasColumnType("decimal(18,2)");
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETUTCDATE()");

                // Seed data
                entity.HasData(
                    new Employee
                    {
                        Id = 1,
                        FirstName = "John",
                        LastName = "Smith",
                        Email = "john.smith@company.com",
                        PhoneNumber = "+1-555-0101",
                        Department = "Engineering",
                        Position = "Senior Developer",
                        Salary = 95000,
                        DateOfJoining = new DateTime(2020, 3, 15),
                        DateOfBirth = new DateTime(1990, 6, 20),
                        Address = "123 Tech Street",
                        City = "San Francisco",
                        State = "CA",
                        ZipCode = "94105",
                        Gender = "Male",
                        IsActive = true,
                        CreatedAt = DateTime.UtcNow
                    },
                    new Employee
                    {
                        Id = 2,
                        FirstName = "Sarah",
                        LastName = "Johnson",
                        Email = "sarah.johnson@company.com",
                        PhoneNumber = "+1-555-0102",
                        Department = "Human Resources",
                        Position = "HR Manager",
                        Salary = 75000,
                        DateOfJoining = new DateTime(2019, 7, 1),
                        DateOfBirth = new DateTime(1988, 3, 12),
                        Address = "456 Oak Avenue",
                        City = "New York",
                        State = "NY",
                        ZipCode = "10001",
                        Gender = "Female",
                        IsActive = true,
                        CreatedAt = DateTime.UtcNow
                    },
                    new Employee
                    {
                        Id = 3,
                        FirstName = "Michael",
                        LastName = "Chen",
                        Email = "michael.chen@company.com",
                        PhoneNumber = "+1-555-0103",
                        Department = "Finance",
                        Position = "Financial Analyst",
                        Salary = 68000,
                        DateOfJoining = new DateTime(2021, 1, 10),
                        DateOfBirth = new DateTime(1992, 11, 5),
                        Address = "789 Finance Blvd",
                        City = "Chicago",
                        State = "IL",
                        ZipCode = "60601",
                        Gender = "Male",
                        IsActive = true,
                        CreatedAt = DateTime.UtcNow
                    }
                );
            });
        }
    }
}
