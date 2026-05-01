using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Repositories
{
    public interface IEmployeeRepository
    {
        Task<PagedResult<Employee>> GetAllAsync(int page, int pageSize, string? search, string? department, bool? isActive);
        Task<Employee?> GetByIdAsync(int id);
        Task<Employee?> GetByEmailAsync(string email);
        Task<Employee> CreateAsync(Employee employee);
        Task<Employee> UpdateAsync(Employee employee);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
        Task<List<string>> GetDepartmentsAsync();
        Task<Dictionary<string, int>> GetDepartmentStatsAsync();
    }
}
