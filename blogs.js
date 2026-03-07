const storageKey = 'meghaBlogs';

const starterBlogs = [
  {
    title: 'Top 5 Mistakes Students Make in Study Abroad Applications',
    category: 'Application Tips',
    author: 'Megha Johari',
    summary: 'A quick guide to avoid common errors in timelines, SOP quality, and university shortlisting.',
    date: new Date().toLocaleDateString()
  },
  {
    title: 'How to Build a Strong Student Profile in Class 11 & 12',
    category: 'Profile Building',
    author: 'Megha Johari',
    summary: 'Practical ideas for extracurriculars, projects, and leadership experiences that boost admission chances.',
    date: new Date().toLocaleDateString()
  }
];

function getBlogs() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) {
    localStorage.setItem(storageKey, JSON.stringify(starterBlogs));
    return starterBlogs;
  }
  return JSON.parse(saved);
}

function saveBlogs(blogs) {
  localStorage.setItem(storageKey, JSON.stringify(blogs));
}

function renderBlogs() {
  const container = document.getElementById('blog-list');
  const blogs = getBlogs();

  container.innerHTML = blogs
    .map(
      (blog) => `
      <article class="blog-item">
        <h3>${blog.title}</h3>
        <p class="blog-meta">${blog.category} • ${blog.author} • ${blog.date}</p>
        <p>${blog.summary}</p>
      </article>
    `
    )
    .join('');
}

document.getElementById('blog-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const title = document.getElementById('blog-title').value.trim();
  const category = document.getElementById('blog-category').value.trim();
  const author = document.getElementById('blog-author').value.trim();
  const summary = document.getElementById('blog-summary').value.trim();

  const newBlog = {
    title,
    category,
    author,
    summary,
    date: new Date().toLocaleDateString()
  };

  const blogs = [newBlog, ...getBlogs()];
  saveBlogs(blogs);
  renderBlogs();
  event.target.reset();
  document.getElementById('blog-author').value = 'Megha Johari';
});

renderBlogs();
