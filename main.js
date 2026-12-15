document.addEventListener("DOMContentLoaded", function () {
  // 1. تشغيل قائمة الموبايل (التلات شرط)
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });

    // قفل القائمة تلقائياً بعد الضغط على أي رابط في الموبايل
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
      });
    });
  }

  // 2. عرض الفعاليات في صفحة events.html إذا وجدت حاوية الفعاليات والبيانات
  const eventsContainer = document.getElementById("events-list");
  if (eventsContainer && typeof eventsData !== "undefined" && Array.isArray(eventsData)) {
    eventsContainer.innerHTML = eventsData
      .map(
        (ev, index) => `
        <div class="card">
          <h3>${ev.title || "فعالية"}</h3>
          <p>${ev.date || ""} - ${ev.location || ""}</p>
          <p>${ev.description || ""}</p>
          <a href="event-details.html?id=${ev.id ?? index}" class="btn">التفاصيل والتسجيل</a>
        </div>
      `
      )
      .join("");
  }

  // 3. عرض تفاصيل فعالية واحدة في صفحة event-details.html إذا وجدت
  const detailsContainer = document.getElementById("event-details");
  if (detailsContainer && typeof eventsData !== "undefined" && Array.isArray(eventsData)) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const eventItem =
      eventsData.find((ev, idx) => String(ev.id ?? idx) === String(idParam)) || eventsData[0];

    if (eventItem) {
      detailsContainer.innerHTML = `
        <div class="card">
          <h2>${eventItem.title || "تفاصيل الفعالية"}</h2>
          <p><strong>الموعد:</strong> ${eventItem.date || "غير محدد"}</p>
          <p><strong>المكان:</strong> ${eventItem.location || "مقر النادي"}</p>
          <p>${eventItem.description || ""}</p>
          <a href="register-event.html?event=${encodeURIComponent(eventItem.title || "")}" class="btn">سجل الآن</a>
        </div>
      `;
    }
  }
});