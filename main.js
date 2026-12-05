document.addEventListener("DOMContentLoaded", () => {
  // 1. تفعيل قائمة الموبايل (Hamburger Menu) في كل الصفحات
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // 2. عرض الأخبار وأقرب الفعاليات في الصفحة الرئيسية (index.html)
  const homeNewsContainer = document.getElementById("home-news");
  const homeEventsContainer = document.getElementById("home-events");

  if (homeNewsContainer && typeof newsData !== "undefined") {
    homeNewsContainer.innerHTML = newsData
      .map(
        (item) => `
        <div class="card">
          <div>
            <span class="badge">${item.date}</span>
            <h3>${item.title}</h3>
            <p>${item.content}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  if (homeEventsContainer && typeof eventsData !== "undefined") {
    homeEventsContainer.innerHTML = eventsData
      .slice(0, 3)
      .map(
        (ev) => `
        <div class="card">
          <div>
            <span class="badge">${ev.category} | ${ev.date}</span>
            <h3>${ev.title}</h3>
            <p>${ev.summary}</p>
            <p><strong>المكان:</strong> ${ev.location}</p>
          </div>
          <a href="event-details.html?id=${ev.id}" class="btn btn-primary">التفاصيل والتسجيل</a>
        </div>
      `
      )
      .join("");
  }
});