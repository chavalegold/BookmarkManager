using BookmarkManager.Data;
using BookmarkManager.Web.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.CompilerServices;

namespace BookmarkManager.Web.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookmarkController : ControllerBase
    {
        private readonly string _connectionString;

        public BookmarkController(IConfiguration configuration)
        {
            _connectionString = configuration.GetConnectionString("ConStr");
        }

        [HttpGet]
        [Route("getbookmarks")]
        public List<Bookmark> GetBookmarks()
        {
            var user = GetCurrentUser();
            var repo = new BookmarkRepository(_connectionString);
            return repo.GetBookmarks(user.Id);
        }

        [HttpPost]
        [Route("addBookmark")]
        public void AddBookmark(Bookmark bookmark)
        {
            var repo = new BookmarkRepository(_connectionString);
            repo.Add(bookmark);
        }

        [HttpPost]
        [Route("updatetitle")]
        public void UpdateBookmarkTitle(UpdateTitleViewModel viewModel)
        {
            var repo = new BookmarkRepository(_connectionString);
            repo.UpdateTitle(viewModel.Title, viewModel.BookmarkId);
        }

        [HttpPost]
        [Route("delete")]
        public void DeleteBookmark(DeleteViewModel viewModel)
        {
            var user = GetCurrentUser();
            var repo = new BookmarkRepository(_connectionString);
            if(!repo.UserOwnsBookmark(user.Id, viewModel.BookmarkId))
            {
                return;
            }
            repo.Delete(viewModel.BookmarkId);
        }

        private User GetCurrentUser()
        {
            var userRepo = new UserRepository(_connectionString);
            return userRepo.GetByEmail(User.Identity.Name);
        }

    }
}
