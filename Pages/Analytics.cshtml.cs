using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using SiteXelion.Data;
using SiteXelion.Models;

namespace SiteXelion.Pages
{
    public class AnalyticsModel : PageModel
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly ILogger<AnalyticsModel> _logger;

        public AnalyticsModel(ApplicationDbContext dbContext, ILogger<AnalyticsModel> logger)
        {
            _dbContext = dbContext;
            _logger = logger;
        }

        public List<Application> Applications { get; set; } = new();
        public int TotalApplications { get; set; }
        public int NewApplications { get; set; }
        public int ViewedApplications { get; set; }

        public async Task OnGetAsync()
        {
            try
            {
                Applications = await _dbContext.Applications
                    .OrderByDescending(a => a.CreatedAt)
                    .ToListAsync();

                TotalApplications = Applications.Count();
                NewApplications = Applications.Count(a => a.Status == "New");
                ViewedApplications = Applications.Count(a => a.Status == "Viewed");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error loading applications");
            }
        }

        public async Task<IActionResult> OnPostDeleteAsync(int id)
        {
            try
            {
                var application = await _dbContext.Applications.FindAsync(id);
                if (application != null)
                {
                    _dbContext.Applications.Remove(application);
                    await _dbContext.SaveChangesAsync();
                    _logger.LogInformation($"Application {id} deleted");
                }
                return RedirectToPage();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting application");
                return RedirectToPage();
            }
        }

        public async Task<IActionResult> OnPostMarkAsViewedAsync(int id)
        {
            try
            {
                var application = await _dbContext.Applications.FindAsync(id);
                if (application != null)
                {
                    application.Status = "Viewed";
                    await _dbContext.SaveChangesAsync();
                    _logger.LogInformation($"Application {id} marked as viewed");
                }
                return RedirectToPage();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating application");
                return RedirectToPage();
            }
        }
    }
}
