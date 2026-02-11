using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using SiteXelion.Data;
using SiteXelion.Models;

namespace SiteXelion.Pages
{
    public class IndexModel : PageModel
    {
        private readonly ILogger<IndexModel> _logger;
        private readonly ApplicationDbContext _dbContext;

        public IndexModel(ILogger<IndexModel> logger, ApplicationDbContext dbContext)
        {
            _logger = logger;
            _dbContext = dbContext;
        }

        [BindProperty]
        public Application NewApplication { get; set; } = new();

        // Live data for homepage
        public int TotalApplications { get; set; }
        public List<Application> RecentApplications { get; set; } = new();

        public async Task OnGetAsync()
        {
            TotalApplications = await _dbContext.Applications.CountAsync();
            RecentApplications = await _dbContext.Applications
                .OrderByDescending(a => a.CreatedAt)
                .Take(3)
                .ToListAsync();
        }

        public async Task<IActionResult> OnPostAsync()
        {
            // This is the default POST handler (called when form is submitted)
            return await OnPostSubmitAsync();
        }

        public async Task<IActionResult> OnPostSubmitAsync()
        {
            _logger.LogInformation("===== FORM SUBMITTED =====");
            _logger.LogInformation($"NewApplication is null: {NewApplication == null}");
            _logger.LogInformation($"Name: '{NewApplication?.Name}'");
            _logger.LogInformation($"Email: '{NewApplication?.Email}'");
            _logger.LogInformation($"Message: '{NewApplication?.Message}'");
            _logger.LogInformation($"ModelState.IsValid: {ModelState.IsValid}");
            
            foreach (var modelState in ModelState.Values)
            {
                foreach (var error in modelState.Errors)
                {
                    _logger.LogError($"ModelState Error: {error.ErrorMessage}");
                }
            }

            if (string.IsNullOrEmpty(NewApplication?.Name) || 
                string.IsNullOrEmpty(NewApplication?.Email) || 
                string.IsNullOrEmpty(NewApplication?.Message))
            {
                _logger.LogWarning("❌ Invalid form data - empty fields");
                return RedirectToPage();
            }

            try
            {
                var application = new Application
                {
                    Name = NewApplication.Name?.Trim() ?? "",
                    Email = NewApplication.Email?.Trim() ?? "",
                    Message = NewApplication.Message?.Trim() ?? "",
                    CreatedAt = DateTime.UtcNow,
                    Status = "New"
                };

                _logger.LogInformation($"Adding to DB: Name={application.Name}, Email={application.Email}");
                _dbContext.Applications.Add(application);
                await _dbContext.SaveChangesAsync();

                _logger.LogInformation($"✅ SAVED! ID: {application.Id}");
                return RedirectToPage();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ ERROR saving application");
                return RedirectToPage();
            }
        }
    }
}

