// Load and display blogs
let allBlogs = [];

async function loadBlogs() {
  try {
    const response = await fetch("data/blogs.json");
    const blogData = await response.json();
    allBlogs = blogData.blogs;

    // Check if a specific blog ID is requested
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");

    if (blogId) {
      displaySinglePost(parseInt(blogId));
    } else {
      displayBlogList();
    }

    renderFooter();
  } catch (error) {
    console.error("Error loading blogs:", error);
  }
}

// Display all blogs in list view
function displayBlogList() {
  const blogListView = document.getElementById("blog-list");
  const singlePostView = document.getElementById("single-post");

  blogListView.style.display = "block";
  singlePostView.style.display = "none";

  const container = document.getElementById("blogs-container");
  container.innerHTML = allBlogs
    .map(
      (blog) => `
    <div class="bg-slate-800 rounded-lg p-6 hover:shadow-lg transition cursor-pointer border border-gray-700"
      onclick="viewPost(${blog.id})">
      <div class="flex gap-6">
        <img src="${blog.thumbnail}" alt="${blog.title}" class="w-32 h-32 object-cover rounded-lg flex-shrink-0">
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <span class="text-xs font-semibold text-indigo-300 bg-indigo-900/30 px-2 py-1 rounded">${blog.category}</span>
            <span class="text-xs text-gray-400">${formatBlogDate(blog.date)}</span>
          </div>
          <h2 class="text-2xl font-bold text-gray-100 mb-2 hover:text-indigo-300">${blog.title}</h2>
          <p class="text-gray-400 mb-3">${blog.excerpt}</p>
          <div class="flex justify-between items-center text-sm text-gray-500">
            <span>${blog.readTime}</span>
            <span>By ${blog.author}</span>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// Display single blog post
function displaySinglePost(blogId) {
  const blog = allBlogs.find((b) => b.id === blogId);

  if (!blog) {
    alert("Blog post not found!");
    window.location.href = "blog.html";
    return;
  }

  const blogListView = document.getElementById("blog-list");
  const singlePostView = document.getElementById("single-post");

  blogListView.style.display = "none";
  singlePostView.style.display = "block";

  // Update page title
  document.title = `${blog.title} - Blog`;

  // Render post header
  const postHeader = document.getElementById("post-header");
  postHeader.innerHTML = `
    <h1 class="text-4xl font-bold text-gray-100 mb-4">${blog.title}</h1>
    <div class="flex flex-wrap items-center gap-6 text-gray-400">
      <div class="flex items-center gap-2">
        <i class="fas fa-calendar-alt"></i>
        <span>${formatBlogDate(blog.date)}</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="fas fa-user"></i>
        <span>${blog.author}</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="fas fa-tag"></i>
        <span class="bg-indigo-900/30 text-indigo-300 px-3 py-1 rounded text-sm">${blog.category}</span>
      </div>
      <div class="flex items-center gap-2">
        <i class="fas fa-clock"></i>
        <span>${blog.readTime}</span>
      </div>
    </div>
    <img src="${blog.thumbnail}" alt="${blog.title}" class="w-full h-96 object-cover rounded-lg mt-6">
  `;

  // Render post content (convert markdown to HTML)
  const postContent = document.getElementById("post-content");
  postContent.innerHTML = markdownToHtml(blog.content);

  // Render navigation
  renderPostNavigation(blogId);
}

// Markdown to HTML converter (simple implementation)
function markdownToHtml(markdown) {
  let html = markdown;

  // Headings
  html = html.replace(/^### (.*?)$/gm, '<h3 class="text-2xl font-bold text-indigo-300 mt-6 mb-3">$1</h3>');
  html = html.replace(/^## (.*?)$/gm, '<h2 class="text-3xl font-bold text-indigo-300 mt-8 mb-4">$1</h2>');
  html = html.replace(/^# (.*?)$/gm, '<h1 class="text-4xl font-bold text-gray-100 mb-6">$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-100">$1</strong>');

  // Code blocks
  html = html.replace(
    /```(.*?)\n([\s\S]*?)```/g,
    '<pre class="bg-gray-900 p-4 rounded-lg overflow-x-auto my-4"><code class="text-indigo-200">$2</code></pre>'
  );

  // Inline code
  html = html.replace(/`([^`]+)`/g, '<code class="bg-gray-900 text-indigo-200 px-2 py-1 rounded text-sm">$1</code>');

  // Lists
  html = html.replace(/^\* (.*?)$/gm, '<li class="ml-6 list-disc text-gray-300">$1</li>');
  html = html.replace(/(<li class="ml-6 list-disc.*?<\/li>)/s, '<ul class="my-4">$1</ul>');

  // Paragraphs
  html = html
    .split("\n\n")
    .map((paragraph) => {
      if (!paragraph.includes("<") || paragraph.includes("</")) {
        return `<p class="text-gray-300 leading-relaxed my-4">${paragraph}</p>`;
      }
      return paragraph;
    })
    .join("");

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-indigo-300 hover:text-indigo-100 underline">$1</a>');

  return html;
}

// Render navigation between posts
function renderPostNavigation(currentBlogId) {
  const currentIndex = allBlogs.findIndex((b) => b.id === currentBlogId);
  const prevPost = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextPost = currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;

  const prevPostDiv = document.getElementById("prev-post");
  const nextPostDiv = document.getElementById("next-post");

  if (prevPost) {
    prevPostDiv.innerHTML = `
      <div onclick="viewPost(${prevPost.id})" class="flex items-center gap-2">
        <i class="fas fa-arrow-left"></i>
        <span>${prevPost.title}</span>
      </div>
    `;
  } else {
    prevPostDiv.innerHTML = "";
  }

  if (nextPost) {
    nextPostDiv.innerHTML = `
      <div onclick="viewPost(${nextPost.id})">
        <span>${nextPost.title}</span>
        <i class="fas fa-arrow-right ml-2"></i>
      </div>
    `;
  } else {
    nextPostDiv.innerHTML = "";
  }
}

// View a specific post
function viewPost(blogId) {
  window.location.href = `blog.html?id=${blogId}`;
}

// Format date
function formatBlogDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", options);
}

// Render Footer
function renderFooter() {
  const footer = document.getElementById("site-footer");
  footer.className = "text-center p-6 border-t border-gray-700";
  footer.innerHTML = `
    <p class="text-sm text-gray-400">© ${new Date().getFullYear()} Samson Olalekan. All rights reserved.</p>
  `;
}

// Load blogs on page load
document.addEventListener("DOMContentLoaded", loadBlogs);
