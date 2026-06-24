using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BookmarkManager.Data
{
    public class BookmarkRepository
    {
        private readonly string _connectionString;

        public BookmarkRepository(string connectionString)
        {
            _connectionString = connectionString;
        }


        public List<Bookmark> GetBookmarks(int userId)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            return context.Bookmarks.Where(b => b.UserId == userId).ToList();
        }

        public void Add(Bookmark bookmark)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Bookmarks.Add(bookmark);
            context.SaveChanges();
        }

        public void UpdateTitle(string title, int bookmarkId)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Database.ExecuteSqlInterpolated($"UPDATE Bookmarks SET Title = {title} WHERE Id = {bookmarkId}");
        }

        public void Delete(int bookmarkId)
        {
            using var context = new BookmarkManagerDataContext(_connectionString);
            context.Database.ExecuteSqlInterpolated($"DELETE From Bookmarks WHERE Id = {bookmarkId}");
        }

        public bool UserOwnsBookmark (int userId, int bookmarkId)
        {
            using var context = new BookmarkManagerDataContext (_connectionString); 
            return context.Bookmarks.Any(b => b.UserId == userId && b.Id == bookmarkId);
        }

    }
}
