/* =========================== Personal Blog Platform
   =========================== */

const STORAGE_KEY = 'blogPosts';

// ---------- State ----------
let posts = [];         
let editingPostId = null; 

// ---------- DOM Elements ----------
const form = document.querySelector('#post-form');
const titleInput = document.querySelector('#post-title');
const contentInput = document.querySelector('#post-content');
const titleError = document.querySelector('#title-error');
const contentError = document.querySelector('#content-error');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const formHeading = document.querySelector('#form-heading');
const postsContainer = document.querySelector('#posts-container');

// ---------- Utility Functions ----------

// Generate a reasonably unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// Save posts array to localStorage
function savePosts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (err) {
    console.error('Could not save posts:', err);
    alert('Unable to save posts. Your browser storage may be full or disabled.');
  }
}

// Load posts array from localStorage
function loadPosts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    posts = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(posts)) posts = [];
  } catch (err) {
    console.error('Could not load posts:', err);
    posts = [];
  }
}

// Escape user text so it can't inject HTML when using template literals
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Format a timestamp for display
function formatDate(iso) {
  return new Date(iso).toLocaleString();
}

// ---------- Validation ----------

function clearErrors() {
  titleError.textContent = '';
  contentError.textContent = '';
  titleInput.classList.remove('invalid');
  contentInput.classList.remove('invalid');
}

// Returns true if valid; otherwise shows custom error messages
function validateForm() {
  clearErrors();
  let isValid = true;
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (title === '') {
    titleError.textContent = 'Please enter a title for your post.';
    titleInput.classList.add('invalid');
    isValid = false;
  } else if (title.length < 3) {
    titleError.textContent = 'Title must be at least 3 characters long.';
    titleInput.classList.add('invalid');
    isValid = false;
  }

  if (content === '') {
    contentError.textContent = 'Please write some content for your post.';
    contentInput.classList.add('invalid');
    isValid = false;
  }

  return isValid;
}

// ---------- Rendering ----------

function renderPosts() {
  postsContainer.innerHTML = '';

  if (posts.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-message';
    empty.textContent = 'No posts yet. Write your first one above!';
    postsContainer.appendChild(empty);
    return;
  }

  // Newest first
  const sorted = [...posts].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  sorted.forEach(post => {
    const article = document.createElement('article');
    article.className = 'post' + (post.id === editingPostId ? ' editing' : '');
    article.dataset.id = post.id;

    article.innerHTML = `
      <h3>${escapeHTML(post.title)}</h3>
      <time datetime="${post.timestamp}">${formatDate(post.timestamp)}${post.updated ? ' (edited)' : ''}</time>
      <p>${escapeHTML(post.content)}</p>
      <div class="post-actions">
        <button type="button" class="edit-btn" data-id="${post.id}">Edit</button>
        <button type="button" class="delete-btn" data-id="${post.id}">Delete</button>
      </div>
    `;
    postsContainer.appendChild(article);
  });
}

// ---------- Form mode helpers ----------

function resetFormMode() {
  editingPostId = null;
  form.reset();
  clearErrors();
  formHeading.textContent = 'New Post';
  submitBtn.textContent = 'Add Post';
  cancelBtn.classList.add('hidden');
}

function startEditing(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  editingPostId = id;
  titleInput.value = post.title;
  contentInput.value = post.content;
  clearErrors();
  formHeading.textContent = 'Edit Post';
  submitBtn.textContent = 'Update Post';
  cancelBtn.classList.remove('hidden');
  renderPosts();
  form.scrollIntoView({ behavior: 'smooth' });
  titleInput.focus();
}

// ---------- Event Handlers ----------

// Create or update a post on submit
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!validateForm()) return;

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (editingPostId) {
    // Update existing post
    const post = posts.find(p => p.id === editingPostId);
    if (post) {
      post.title = title;
      post.content = content;
      post.updated = true;
    }
  } else {
    // Create new post
    posts.push({
      id: generateId(),
      title,
      content,
      timestamp: new Date().toISOString()
    });
  }

  savePosts();
  resetFormMode();
  renderPosts();
});

// Event delegation for Edit / Delete buttons
postsContainer.addEventListener('click', event => {
  const btn = event.target.closest('button');
  if (!btn) return;
  const id = btn.dataset.id;

  if (btn.classList.contains('edit-btn')) {
    startEditing(id);
  } else if (btn.classList.contains('delete-btn')) {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    posts = posts.filter(p => p.id !== id);
    // If the deleted post was being edited, reset the form
    if (editingPostId === id) resetFormMode();
    savePosts();
    renderPosts();
  }
});

// Cancel editing
cancelBtn.addEventListener('click', () => {
  resetFormMode();
  renderPosts();
});

// Clear error as the user types
titleInput.addEventListener('input', () => {
  titleError.textContent = '';
  titleInput.classList.remove('invalid');
});
contentInput.addEventListener('input', () => {
  contentError.textContent = '';
  contentInput.classList.remove('invalid');
});

// ---------- Init ----------
loadPosts();
renderPosts();
