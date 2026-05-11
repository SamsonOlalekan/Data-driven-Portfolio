// Load profile.json and render sections
async function loadProfile() {
  try {
    const response = await fetch("data/profile.json");
    const data = await response.json();

    
    
    renderHero(data.profile);
    renderPersonal(data.personalDetails);
    renderSocials(data.socials);
    renderLanguages(data.languages);
    renderHobbies(data.hobbies);
    renderExperience(data.experience);
    renderEducation(data.education);
    renderProjects(data.projects);
    renderBlogPreviews();
    renderSkills(data.skills);
    renderCourses(data.courses);
    renderFooter(data.footer);
  } catch (error) {
    console.error("Error loading profile.json:", error);
  }
}

// Render Hero Section (Header)
function renderHero(profile) {
  const heroSection = document.getElementById("hero");
  heroSection.className = "bg-slate-800";
  heroSection.innerHTML = `
  <div class="py-12 md:py-16 max-w-5xl mx-auto p-6 flex flex-col items-center text-center gap-6">
    <!-- Profile Image -->
    <img 
      src="${profile.photo.src}" 
      alt="${profile.photo.alt}" 
      class="w-40 h-40 rounded-full animate-fadeInUp object-cover shadow-md border-3 border-stone-500"
    />

    <!-- Profile Content -->
    <div class="flex-1 animate-slideInLeft">
      <h1 class="text-xl md:text-2xl animate-slideInRight font-bold text-gray-100 dark:text-white">
        ${profile.name}
      </h1>
      <p class="mt-2 text-lg md:text-xl font-semibold text-indigo-300 animate-slideInRight dark:text-indigo-300">
        ${profile.role}
      </p>
      <p class="mt-3 text-sm md:text-base text-gray-300 dark:text-gray-300 animate-slideInUp leading-relaxed max-w-2xl mx-auto">
        ${profile.summary}
      </p>
      
      <!-- Blog Button -->
      <div class="mt-6">
        <a href="blog.html" class="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition duration-300 shadow-md hover:shadow-lg">
          <i class="fas fa-blog"></i>
          Read My Blog
        </a>
      </div>
    </div>
  </div>

  `;
}

//  Render Personal Info
function renderPersonal(details) {
  const personal = document.getElementById("personal");
  if (!personal) return;

  personal.className = "card shadow-md rounded-lg p-6 mt-4 bg-slate-800";

  personal.innerHTML = `
    <h2 class="section-title text-2xl font-semibold text-gray-100 mb-3">Personal Details</h2>
    <ul class="space-y-2 text-gray-100 gap-3">
      <li class="flex items-center gap-3 text-indigo-100">
        <i class="fas fa-envelope text-indigo-400"></i>
        <a href="mailto:${details.email}" class="hover:underline">${details.email}</a>
      </li>
      <li class="flex items-center gap-3 text-indigo-100">
        <i class="fas fa-globe text-indigo-400"></i>
        <a href="${details.website}" target="_blank" class="hover:underline">${details.website}</a>
      </li>
      <li class="flex items-center gap-3 text-indigo-100">
        <i class="fas fa-phone text-indigo-400"></i>
        <a href="tel:${details.phone}">${details.phone}</a>
      </li>
      <li class="flex items-center gap-3 text-indigo-100">
        <i class="fas fa-map-marker-alt text-indigo-400"></i>
        <span>${details.address}</span>
      </li>
    </ul>
  `;
}



// Render Socials
function renderSocials(socials) {
  const socialsSection = document.getElementById("socials");
  if (!socialsSection) return;

  socialsSection.className = "card shadow-md rounded-lg p-6 mt-4 bg-slate-800";

  socialsSection.innerHTML = `
    <h2 class="section-title text-2xl font-semibold mb-3 text-gray-100">Socials</h2>
    <ul class="space-y-2 text-gray-100">
      ${socials
        .map(
          (s) => `
          <li class="flex items-center space-x-2">
            <img src="${s.icon}" alt="${s.platform} icon" class="h-5 w-5 rounded-full">
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="hover:underline">
               ${s.handle}
            </a>
          </li>`
        )
        .join("")}
    </ul>
  `;
}



//  Render Languages
function renderLanguages(languages) {
  const languagesSection = document.getElementById("languages");
  if (!languagesSection) return;

  
  languagesSection.className = "card shadow-md rounded-lg p-6 mt-4 bg-slate-800";

  languagesSection.innerHTML = `
    <h2 class="section-title text-xl font-semibold mb-3 text-gray-100">Languages</h2>
    <ul class="space-y-1 text-gray-100">
      ${languages
        .map(
          (lang) => `
          <li class="flex items-center justify-between gap-4">
            <span class="font-semibold">${lang.name}</span>
            <span class="font-semibold text-indigo-100">${lang.proficiency}</span>
          </li>`
        )
        .join("")}
    </ul>
  `;
}



//  Render Hobbies //
function renderHobbies(hobbies) {
  const hobbiesSection = document.getElementById("hobbies");
  if (!hobbiesSection) return;

  hobbiesSection.className = "card shadow-md rounded-lg p-6 mt-4 bg-slate-800";
  hobbiesSection.innerHTML = `
    <h2 class="text-xl font-semibold mb-3 text-gray-100 section-title">Hobbies</h2>
    <ul class="flex flex-wrap gap-2">
      ${hobbies
        .map(
          (hobby) =>
            `<li class="bg-indigo-100 dark:bg-indigo-900 px-3 py-1 rounded-full text-sm">${hobby}</li>`
        )
        .join("")}
    </ul>
  `;
}



//  Render Experience
function renderExperience(experiences) {
  const expSection = document.getElementById("experience");
  if (!expSection) return;

  expSection.className = "card shadow-md rounded-lg p-8 mt-4";

  expSection.innerHTML = `
    <h2 class="section-title text-2xl font-bold mb-4 text-gray-100">Experience</h2>
    <div class="space-y-6">
      ${experiences
        .map(
          (exp) => `
          <article class="card border-l-4 border-indigo-500 bg-white/5 dark:bg-gray-900/30 
             rounded-xl shadow-md hover:shadow-lg transition p-6 space-y-4">
            <div class="flex items-start justify-between">
              <div class="flex items-center gap-3">
                <img src="${exp.logo}" alt="${exp.company} logo" 
                   class="h-10 w-10 rounded-lg object-contain shadow-sm">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">${exp.company}</h3>
                  <h4 class="text-sm font-medium underline hover:text-teal-200 underline-offset-2 text-gray-500 dark:text-gray-400">${exp.role}</h4>
                </div>
              </div>
              <p class="font-medium text-indigo-600 dark:text-indigo-300 whitespace-nowrap">
                ${formatDate(exp.startDate)} – ${formatDate(exp.endDate)}
              </p>
            </div>
            <p class="text-sm text-gray-500 dark:text-gray-400">${exp.location}</p>
            <p class="font-medium text-gray-700 dark:text-gray-300 leading-relaxed">${exp.summary}</p>
            <ul class="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
              ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("")}
    </div>
  `;
}



//  Render Education
function renderEducation(education) {
  const eduSection = document.getElementById("education");
  if (!eduSection) return;

  eduSection.className = "card shadow-md rounded-lg p-6 mt-4";

  eduSection.innerHTML = `
    <h2 class="section-title text-2xl font-bold mb-4 text-gray-100">Education</h2>
    <div id="education-list" class="space-y-4">
      ${education
        .map(
          (edu) => `
        <div class="card flex gap-3 border-b pb-3 items-start space-x-4 p-4 rounded-lg 
          border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
          <div class="w-16 h-16 flex-shrink-0 flex items-center justify-center 
            bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <img src="${edu.logo}" alt="${edu.institution} logo" class="h-max w-12 object-fill">
          </div>
          <div>
            <h4 class="text-lg font-semibold text-gray-800 dark:text-gray-100">${edu.institution}</h4>
            <p class="text-sm text-gray-200 dark:text-gray-400">${edu.degree}</p>
            <p class="mt-1 text-gray-500 dark:text-gray-300">${edu.location}</p>
            <p class="text-sm text-gray-500 dark:text-gray-400">${edu.startDate} - ${edu.endDate}</p>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}



//  Render Projects
function renderProjects(projects) {
  const projSection = document.getElementById("projects");
  if (!projSection) return;

  projSection.className = "card shadow-md rounded-lg p-6 mt-4";

  projSection.innerHTML = `
    <h2 class="section-title text-2xl font-bold mb-4 text-gray-100">Projects</h2>

    <div class="grid md:grid-cols-2 gap-6">
      ${projects
        .map(
          (p) => `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition hover:shadow-lg hover:scale-105 card-hover">
          <img src="${p.coverImage.src}" alt="${p.coverImage.alt}" class="w-full h-40 object-cover">
          <div class="p-4">
            <h3 class="font-semibold text-lg mb-2">${p.title}</h3>
            <p class="text-gray-100 mb-2">${p.summary}</p>
            <div class="flex flex-wrap gap-2 mb-3">
              ${p.tags
                .map(
                  (tag) =>
                    `<span class="px-2 py-1 skill-set text-xs bg-blue-100 text-blue-600 hover:bg-amber-200 rounded">${tag}</span>`
                )
                .join("")}
            </div>
            <div class="flex gap-4">
              ${p.links
                .map(
                  (link) =>
                    `<a href="${link.url}" target="_blank" class="inline-block px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700">${link.label}</a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}


// Render Blog Previews
async function renderBlogPreviews() {
  const blogSection = document.getElementById("blog");
  if (!blogSection) return;

  try {
    const response = await fetch("data/blogs.json");
    const blogData = await response.json();
    const blogs = blogData.blogs.slice(0, 3); // Show only first 3 blogs

    blogSection.className = "card shadow-md rounded-lg p-6 mt-4";
    blogSection.innerHTML = `
      <div class="flex justify-between items-center mb-4">
        <h2 class="section-title text-2xl font-bold text-gray-100">Latest Blog Posts</h2>
        <a href="blog.html" class="text-indigo-300 hover:text-indigo-100 text-sm font-semibold">View All →</a>
      </div>

      <div class="grid md:grid-cols-3 gap-4">
        ${blogs
          .map(
            (blog) => `
          <article class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition hover:shadow-lg hover:scale-105 cursor-pointer"
            onclick="window.location.href='blog.html?id=${blog.id}'">
            <img src="${blog.thumbnail}" alt="${blog.title}" class="w-full h-40 object-cover">
            <div class="p-4">
              <div class="flex items-center justify-between mb-2">
                <span class="text-xs font-semibold text-indigo-300 bg-indigo-900/30 px-2 py-1 rounded">${blog.category}</span>
                <span class="text-xs text-gray-400">${blog.date}</span>
              </div>
              <h3 class="font-semibold text-lg mb-2 text-gray-900 dark:text-gray-100 line-clamp-2">${blog.title}</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">${blog.excerpt}</p>
              <div class="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                <span>${blog.readTime}</span>
                <span>By ${blog.author}</span>
              </div>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  } catch (error) {
    console.error("Error loading blogs:", error);
  }
}


// Render Skills
function renderSkills(skills) {
  const skillsSection = document.getElementById("skills");
  if (!skillsSection) return;
  skillsSection.className = "card shadow-md rounded-lg p-4 mt-4";
  skillsSection.innerHTML = `
    <h2 class="section-title text-2xl font-bold mb-4 text-gray-100">Skills</h2>

    <div id="skills-list" class="flex flex-wrap gap-3">
      ${skills
        .map(
          (skill) =>
            `<span class="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm skill-set">${skill}</span>`
        )
        .join("")}
    </div>
  `;
}



// Render Courses
function renderCourses(courses) {
  const coursesSection = document.getElementById("courses");
  if (!coursesSection) return;
  coursesSection.className = "card shadow-md rounded-lg p-4 mt-6";
  coursesSection.innerHTML = `
    <h2 class="section-title text-2xl font-bold mb-4 text-gray-100">Courses</h2>
    <ul id="courses-list" class="space-y-5">
      ${courses
        .map(
          (c) => `
        <li class="card gap-3 border-b pb-3 items-start space-x-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition">
          <h3 class="font-semibold text-blue-200">${c.title}</h3>
          <p class="text-sm text-gray-100">${c.provider}</p>
          <p class="text-xs text-gray-100">${formatDate(c.startDate)} – ${formatDate(c.endDate)}</p>
          <a href="${c.certificateUrl}" target="_blank" class="text-blue-100 hover:text-amber-200 text-sm bg-blue-600 rounded p-0.5 object-center mt-2">View Certificate</a>
        </li>
      `
        )
        .join("")}
    </ul>
  `;
}


// Render Footer
function renderFooter() {
  const footer = document.getElementById("site-footer");
  footer.className =
    "text-center p-4 mt-6 border-t border-gray-200 dark:border-gray-700";
  footer.innerHTML = `
    <p class="text-xxs text-white justify-center dark:text-white">© ${new Date().getFullYear()} Samson Olalekan. All rights reserved.</p>
  `;
}




document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const sidebar = document.getElementById("sidebar");
  const mainSections = [
    document.getElementById("experience"),
    document.getElementById("education"),
    document.getElementById("projects"),
    document.getElementById("blog"),
    document.getElementById("skills"),
    document.getElementById("courses"),
  ];

  // Hero Alignment 
  const hero = document.getElementById("hero");
  let maxWidth = "1200px";
  let margin = "4rem auto";
  if (hero) {
    const rect = hero.getBoundingClientRect();
    maxWidth = `${rect.width}px`;
    margin = `2rem ${rect.left}px`; 
  }

  // Content Wrapper
  Object.assign(content.style, {
    display: "flex",
    gap: "24px", 
    alignItems: "flex-start",
    padding: "20px",
    maxWidth: maxWidth,
    margin: margin,
  });

  // Sidebar (Left Column)
  Object.assign(sidebar.style, {
    flex: "0 0 260px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    padding: ""
  });

  sidebar.querySelectorAll("section").forEach((sec) => {
    Object.assign(sec.style, {
      padding: "16px",
      borderRadius: "10px",
      background: "slate-700",
    });
  });

  //  Right Column (Main Section)
  const rightColumn = document.createElement("div");
  Object.assign(rightColumn.style, {
    flex: "1",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  });

  mainSections.forEach((section) => {
    if (section) {
      Object.assign(section.style, {
        padding: "28px",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(219, 211, 211, 0.08)",
      });
      rightColumn.appendChild(section);
    }
  });

  content.appendChild(rightColumn);

  //  Responsive Design
  function handleResize() {
    if (window.innerWidth < 768) {
      content.style.flexDirection = "column";
      sidebar.style.flex = "1";
      rightColumn.style.flex = "1";
    } else {
      content.style.flexDirection = "row";
      sidebar.style.flex = "0 0 260px";
      rightColumn.style.flex = "1";
    }
  }

  handleResize();
  window.addEventListener("resize", handleResize);
});


//  Utility: Date Formatter
function formatDate(dateString) {
  if (!dateString) return "Present";
  const options = { year: "numeric", month: "short" };
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", options);
}



// Run on DOM load
document.addEventListener("DOMContentLoaded", loadProfile);
