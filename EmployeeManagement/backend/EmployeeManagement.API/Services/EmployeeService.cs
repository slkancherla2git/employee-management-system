using AutoMapper;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repositories;

namespace EmployeeManagement.API.Services
{
    public interface IEmployeeService
    {
        Task<ApiResponse<PagedResult<EmployeeListDto>>> GetAllAsync(int page, int pageSize, string? search, string? department, bool? isActive);
        Task<ApiResponse<EmployeeDto>> GetByIdAsync(int id);
        Task<ApiResponse<EmployeeDto>> CreateAsync(CreateEmployeeDto dto);
        Task<ApiResponse<EmployeeDto>> UpdateAsync(int id, UpdateEmployeeDto dto);
        Task<ApiResponse<bool>> DeleteAsync(int id);
        Task<ApiResponse<List<string>>> GetDepartmentsAsync();
        Task<ApiResponse<Dictionary<string, int>>> GetDepartmentStatsAsync();
    }

    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _repository;
        private readonly IMapper _mapper;
        private readonly ILogger<EmployeeService> _logger;

        public EmployeeService(IEmployeeRepository repository, IMapper mapper, ILogger<EmployeeService> logger)
        {
            _repository = repository;
            _mapper = mapper;
            _logger = logger;
        }

        public async Task<ApiResponse<PagedResult<EmployeeListDto>>> GetAllAsync(int page, int pageSize, string? search, string? department, bool? isActive)
        {
            try
            {
                var result = await _repository.GetAllAsync(page, pageSize, search, department, isActive);
                var mappedResult = new PagedResult<EmployeeListDto>
                {
                    Items = _mapper.Map<List<EmployeeListDto>>(result.Items),
                    TotalCount = result.TotalCount,
                    Page = result.Page,
                    PageSize = result.PageSize
                };
                return ApiResponse<PagedResult<EmployeeListDto>>.SuccessResult(mappedResult);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving employees");
                return ApiResponse<PagedResult<EmployeeListDto>>.ErrorResult("Failed to retrieve employees");
            }
        }

        public async Task<ApiResponse<EmployeeDto>> GetByIdAsync(int id)
        {
            try
            {
                var employee = await _repository.GetByIdAsync(id);
                if (employee == null)
                    return ApiResponse<EmployeeDto>.ErrorResult($"Employee with ID {id} not found");

                return ApiResponse<EmployeeDto>.SuccessResult(_mapper.Map<EmployeeDto>(employee));
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving employee {Id}", id);
                return ApiResponse<EmployeeDto>.ErrorResult("Failed to retrieve employee");
            }
        }

        public async Task<ApiResponse<EmployeeDto>> CreateAsync(CreateEmployeeDto dto)
        {
            try
            {
                var existing = await _repository.GetByEmailAsync(dto.Email);
                if (existing != null)
                    return ApiResponse<EmployeeDto>.ErrorResult($"Employee with email {dto.Email} already exists");

                var employee = _mapper.Map<Employee>(dto);
                var created = await _repository.CreateAsync(employee);
                _logger.LogInformation("Created employee {Id}: {Name}", created.Id, $"{created.FirstName} {created.LastName}");
                return ApiResponse<EmployeeDto>.SuccessResult(_mapper.Map<EmployeeDto>(created), "Employee created successfully");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating employee");
                return ApiResponse<EmployeeDto>.ErrorResult("Failed to create employee");
            }
        }

        public async Task<ApiResponse<EmployeeDto>> UpdateAsync(int id, UpdateEmployeeDto dto)
        {
            try
            {
                var employee = await _repository.GetByIdAsync(id);
                if (employee == null)
                    return ApiResponse<EmployeeDto>.ErrorResult($"Employee with ID {id} not found");

                var emailOwner = await _repository.GetByEmailAsync(dto.Email);
                if (emailOwner != null && emailOwner.Id != id)
                    return ApiResponse<EmployeeDto>.ErrorResult($"Email {dto.Email} is already in use by another employee");

                _mapper.Map(dto, employee);
                var updated = await _repository.UpdateAsync(employee);
                return ApiResponse<EmployeeDto>.SuccessResult(_mapper.Map<EmployeeDto>(updated), "Employee updated successfully");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating employee {Id}", id);
                return ApiResponse<EmployeeDto>.ErrorResult("Failed to update employee");
            }
        }

        public async Task<ApiResponse<bool>> DeleteAsync(int id)
        {
            try
            {
                var deleted = await _repository.DeleteAsync(id);
                if (!deleted)
                    return ApiResponse<bool>.ErrorResult($"Employee with ID {id} not found");

                return ApiResponse<bool>.SuccessResult(true, "Employee deleted successfully");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting employee {Id}", id);
                return ApiResponse<bool>.ErrorResult("Failed to delete employee");
            }
        }

        public async Task<ApiResponse<List<string>>> GetDepartmentsAsync()
        {
            var departments = await _repository.GetDepartmentsAsync();
            return ApiResponse<List<string>>.SuccessResult(departments);
        }

        public async Task<ApiResponse<Dictionary<string, int>>> GetDepartmentStatsAsync()
        {
            var stats = await _repository.GetDepartmentStatsAsync();
            return ApiResponse<Dictionary<string, int>>.SuccessResult(stats);
        }
    }
}
