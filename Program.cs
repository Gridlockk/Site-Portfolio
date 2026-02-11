using Microsoft.EntityFrameworkCore;

namespace SiteXelion
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services
            builder.Services.AddRazorPages();
            
            // Add Entity Framework Core with SQLite
            var dbPath = Path.Combine(AppContext.BaseDirectory, "applications.db");
            builder.Services.AddDbContext<SiteXelion.Data.ApplicationDbContext>(options =>
                options.UseSqlite($"Data Source={dbPath}"));

            var app = builder.Build();

            // Log all requests
            app.Use(async (context, next) =>
            {
                Console.WriteLine($"\n🔵 REQUEST: {context.Request.Method} {context.Request.Path}");
                if (context.Request.Method == "POST")
                {
                    Console.WriteLine($"   Form data count: {context.Request.Form.Count}");
                    foreach (var item in context.Request.Form)
                    {
                        Console.WriteLine($"   - {item.Key} = {item.Value}");
                    }
                }
                await next();
            });

            // Initialize database
            using (var scope = app.Services.CreateScope())
            {
                var db = scope.ServiceProvider.GetRequiredService<SiteXelion.Data.ApplicationDbContext>();
                db.Database.EnsureCreated();
                Console.WriteLine($"✓ Database path: {dbPath}");
            }
            Console.WriteLine("✓ Database initialized successfully!");
            app.UseStaticFiles();
            app.MapRazorPages();
            Console.WriteLine("✓ Application started successfully!");
            app.Run();
        }
    }
}

