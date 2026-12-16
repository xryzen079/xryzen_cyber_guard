
document.addEventListener("DOMContentLoaded", () => {

  const navItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  // PAGE NAVIGATION
  navItems.forEach(button => {
    button.addEventListener("click", () => {
      const pageId = button.dataset.page;

      navItems.forEach(item =>
        item.classList.remove("active")
      );

      pages.forEach(page =>
        page.classList.remove("active")
      );

      button.classList.add("active");

      const selectedPage = document.getElementById(pageId);

      if (selectedPage) {
        selectedPage.classList.add("active");
      }
    });
  });

  // SECURITY STATISTICS
  let totalScans = 0;
  let threatsFound = 0;
  let safeResults = 0;

  const history = [];

  function updateStats() {
    document.getElementById("totalScans").textContent = totalScans;
    document.getElementById("threatsFound").textContent = threatsFound;
    document.getElementById("safeResults").textContent = safeResults;

    document.getElementById("lastActivity").textContent =
      history.length ? history[0].time : "--";
  }

  function addActivity(url, status) {
    const now = new Date();

    history.unshift({
      url,
      status,
      time: now.toLocaleTimeString()
    });

    const list = document.getElementById("activityList");
    list.replaceChildren();

    history.forEach(item => {
      const row = document.createElement("div");
      row.className = "activity-item";

      const name = document.createElement("strong");
      name.textContent = item.url;

      const detail = document.createElement("small");
      detail.textContent = item.time + " • " + item.status;

      row.append(name, detail);
      list.appendChild(row);
    });

    updateStats();
  }

  // BASIC URL INPUT VALIDATION ONLY
  const scanButton = document.getElementById("scanUrl");

  scanButton.addEventListener("click", () => {
    const input = document.getElementById("urlInput");
    const result = document.getElementById("urlResult");

    const rawUrl = input.value.trim();

    if (!rawUrl) {
      result.textContent = "Please enter a URL first.";
      return;
    }

    let parsedUrl;

    try {
      parsedUrl = new URL(rawUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Unsupported protocol");
      }

    } catch {
      result.textContent = "Invalid URL. Enter a valid HTTP or HTTPS address.";
      return;
    }

    totalScans++;

    result.textContent =
      "URL format validation successful. This is not a security verdict. " +
      "No threat intelligence scan has been performed yet.";

    addActivity(parsedUrl.hostname, "Format validated");

  });

  updateStats();

});
