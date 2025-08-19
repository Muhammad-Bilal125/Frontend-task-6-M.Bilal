
document.querySelectorAll('.read-more').forEach(button => {
  button.addEventListener('click', () => {
    const moreText = button.previousElementSibling.querySelector('.more-text');
    if (moreText.style.display === 'inline') {
      moreText.style.display = 'none';
      button.textContent = 'Read More';
    } else {
      moreText.style.display = 'inline';
      button.textContent = 'Read Less';
    }
  });
});


document.getElementById('search').addEventListener('keyup', function () {
  const searchTerm = this.value.toLowerCase();
  document.querySelectorAll('.post').forEach(post => {
    const title = post.querySelector('.post-title').textContent.toLowerCase();
    post.style.display = title.includes(searchTerm) ? 'block' : 'none';
  });
});
