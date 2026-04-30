using backend.Entities;
using Microsoft.EntityFrameworkCore;
namespace backend.Data;
public class AppDbContext : DbContext
{
    public DbSet<Client> Clients { get; set; }
    public DbSet<Address> Addresses { get; set; }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Client>()
            .HasMany(c => c.Addresses)
            .WithOne()
            .HasForeignKey(a => a.ClientId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}