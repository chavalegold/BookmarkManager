using Microsoft.EntityFrameworkCore;

namespace BookmarkManager.Data;

public class BookmarkManagerDataContext : DbContext
{
    private readonly string _connectionString;

    

    public BookmarkManagerDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }
    
    public DbSet<Bookmark> Bookmarks { get; set; }
    public DbSet<User > Users { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(_connectionString);
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}