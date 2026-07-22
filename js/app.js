/**
 * 2026 Malaysia & Kedah Calendar & Planner
 * Optimized High-Performance JavaScript Module
 */

// Constants & Configuration
const YEAR = 2026;
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];
const WEEKDAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Official Malaysian National & Kedah State Public Holidays for 2026
const HOLIDAYS = {
  "2026-01-17": "Israk dan Mikraj",
  "2026-02-01": "Hari Thaipusam",
  "2026-02-17": "Tahun Baru Cina",
  "2026-02-18": "Tahun Baru Cina (Hari Kedua)",
  "2026-02-19": "Awal Ramadan",
  "2026-03-21": "Hari Raya Puasa (Aidilfitri)",
  "2026-03-22": "Hari Raya Puasa (Hari Kedua)",
  "2026-05-01": "Hari Pekerja",
  "2026-05-27": "Hari Raya Qurban (Aidiladha)",
  "2026-05-28": "Hari Raya Qurban (Hari Kedua)",
  "2026-05-31": "Hari Wesak",
  "2026-06-01": "Hari Keputeraan YDPA",
  "2026-06-17": "Awal Muharram (Maal Hijrah)",
  "2026-06-21": "Hari Keputeraan Sultan Kedah",
  "2026-08-25": "Maulidur Rasul",
  "2026-08-31": "Hari Kebangsaan",
  "2026-09-16": "Hari Malaysia",
  "2026-11-08": "Hari Deepavali",
  "2026-12-25": "Hari Krismas"
};

// State Variables
let events = {}; // Key: "YYYY-MM-DD", Value: [{ id: "", title: "", time: "" }]
let selectedDateStr = ""; // Currently active date string for the drawer
let editingEventId = ""; // Currently active event ID being edited
let currentViewMode = localStorage.getItem("calendar_view_mode") || "year"; // 'year', 'month', 'week'
let currentViewDate = (function() {
  const now = new Date();
  return now.getFullYear() === YEAR ? now : new Date(YEAR, 6, 22);
})();

// Category Management State
let categories = [
  { id: "cat_meeting", name: "Meeting", color: "#818cf8" },
  { id: "cat_work", name: "Work", color: "#60a5fa" },
  { id: "cat_personal", name: "Personal", color: "#34d399" },
  { id: "cat_important", name: "Important", color: "#f87171" },
  { id: "cat_task", name: "Task", color: "#fbbf24" }
];

// Cached DOM Elements
const yearGridContainer = document.getElementById("year-grid-container");
const monthViewContainer = document.getElementById("month-view-container");
const weekViewContainer = document.getElementById("week-view-container");
const viewModeToggle = document.getElementById("view-mode-toggle");
const viewNavBar = document.getElementById("view-nav-bar");
const viewPeriodLabel = document.getElementById("view-period-label");
const btnNavPrev = document.getElementById("btn-nav-prev");
const btnNavNext = document.getElementById("btn-nav-next");
const btnNavToday = document.getElementById("btn-nav-today");
const monthSelectDropdown = document.getElementById("month-select-dropdown");

const drawerOverlay = document.getElementById("drawer-overlay");
const eventDrawer = document.getElementById("event-drawer");
const drawerCloseBtn = document.getElementById("drawer-close-btn");
const drawerDateTitle = document.getElementById("drawer-date-title");
const drawerDayName = document.getElementById("drawer-day-name");
const drawerHolidayBanner = document.getElementById("drawer-holiday-banner");
const drawerHolidayText = document.getElementById("drawer-holiday-text");
const drawerEventItems = document.getElementById("drawer-event-items");
const addEventForm = document.getElementById("add-event-form");
const formHeadingTitle = document.getElementById("form-heading-title");
const btnSaveEvent = document.getElementById("btn-save-event");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const eventTitleInput = document.getElementById("event-title");
const eventTimeInput = document.getElementById("event-time");
const eventCategoryInput = document.getElementById("event-category");
const eventDescriptionInput = document.getElementById("event-description");
const jsonBadge = document.getElementById("json-badge");
const btnSyncGithub = document.getElementById("btn-sync-github");
const btnGithubConfig = document.getElementById("btn-github-config");
const githubModalOverlay = document.getElementById("github-modal-overlay");
const githubModalCloseBtn = document.getElementById("github-modal-close-btn");
const ghRepoInput = document.getElementById("gh-repo-input");
const ghTokenInput = document.getElementById("gh-token-input");
const ghTokenSaveBtn = document.getElementById("gh-token-save-btn");
const ghTokenClearBtn = document.getElementById("gh-token-clear-btn");

const themeToggle = document.getElementById("theme-toggle");
const globalSearchInput = document.getElementById("global-search");
const searchModalOverlay = document.getElementById("search-modal-overlay");
const searchModalCloseBtn = document.getElementById("search-modal-close-btn");
const searchResultsContainer = document.getElementById("search-results-container");

const btnToday = document.getElementById("btn-today");
const btnExport = document.getElementById("btn-export");

// Utility: Debounce function for input handlers
function debounce(fn, delay = 200) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Initialize application
async function init() {
  // Load Theme Preference
  const savedTheme = localStorage.getItem("calendar_theme") || "dark";
  setTheme(savedTheme);

  // Check for Magic Sync Hash Link (#token=...&repo=...)
  if (window.location.hash && window.location.hash.includes("token=")) {
    try {
      const hashStr = window.location.hash.substring(1);
      const params = new URLSearchParams(hashStr);
      const urlToken = params.get("token");
      const urlRepo = params.get("repo") || "ahmadzabilalbar/cal";
      if (urlToken) {
        localStorage.setItem("gh_pat_token", urlToken);
        localStorage.setItem("gh_repo_name", urlRepo);
        if (ghRepoInput) ghRepoInput.value = urlRepo;
        if (ghTokenInput) ghTokenInput.value = urlToken;
        history.replaceState(null, "", window.location.pathname + window.location.search);
        alert("🎉 Two-Way Auto-Sync connected! Mobile device is now paired.");
      }
    } catch (e) {
      console.warn("Could not parse magic sync link", e);
    }
  }

  // Load saved GitHub config into inputs
  const savedRepo = localStorage.getItem("gh_repo_name") || "ahmadzabilalbar/cal";
  const savedToken = localStorage.getItem("gh_pat_token") || "";
  if (ghRepoInput) ghRepoInput.value = savedRepo;
  if (ghTokenInput) ghTokenInput.value = savedToken;

  // Load event categories
  loadCategories();

  // Async load event details from JSON
  await loadEventsFromJSON();

  // Render active view mode (Year, Month, or Week)
  renderView();

  // Attach Optimized Event Listeners (using Event Delegation where applicable)
  setupEventListeners();
}

function setupEventListeners() {
  // View Mode Toggle Listeners
  if (viewModeToggle) {
    viewModeToggle.addEventListener("click", (e) => {
      const btn = e.target.closest(".view-btn");
      if (btn) {
        const mode = btn.getAttribute("data-view");
        if (mode) setViewMode(mode);
      }
    });
  }

  // Navigation Bar Listeners
  if (btnNavPrev) btnNavPrev.addEventListener("click", navigatePrev);
  if (btnNavNext) btnNavNext.addEventListener("click", navigateNext);
  if (btnNavToday) btnNavToday.addEventListener("click", jumpToToday);
  if (monthSelectDropdown) {
    monthSelectDropdown.addEventListener("change", (e) => {
      const m = parseInt(e.target.value, 10);
      currentViewDate = new Date(currentViewDate.getFullYear(), m, 1);
      renderView();
    });
  }

  // Event Delegation for Day Cell clicks on the entire Year Grid container
  yearGridContainer.addEventListener("click", (e) => {
    const dayCell = e.target.closest(".day-cell:not(.empty-cell)");
    if (dayCell) {
      const dateKey = dayCell.getAttribute("data-date");
      if (dateKey) openDrawer(dateKey);
    }
  });

  // Event Delegation for Search Results click
  searchResultsContainer.addEventListener("click", (e) => {
    const item = e.target.closest(".search-result-item");
    if (item) {
      const dateKey = item.getAttribute("data-date");
      if (dateKey) {
        closeSearchModal();
        const [y, m, d] = dateKey.split("-").map(Number);
        currentViewDate = new Date(y, m - 1, d);
        renderView();
        openDrawer(dateKey);
        const dayEl = document.querySelector(`[data-date="${dateKey}"]`);
        if (dayEl) {
          dayEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  });

  // Controls & Modals
  themeToggle.addEventListener("click", toggleTheme);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  addEventForm.addEventListener("submit", handleAddEvent);
  if (btnCancelEdit) btnCancelEdit.addEventListener("click", resetEventForm);
  
  // Debounced search input handler to optimize response latency
  globalSearchInput.addEventListener("input", debounce(handleSearch, 200));
  
  searchModalCloseBtn.addEventListener("click", closeSearchModal);
  searchModalOverlay.addEventListener("click", (e) => {
    if (e.target === searchModalOverlay) closeSearchModal();
  });
  btnToday.addEventListener("click", jumpToToday);

  btnSyncGithub.addEventListener("click", () => syncWithGitHub(true));
  btnGithubConfig.addEventListener("click", openGitHubModal);
  if (jsonBadge) jsonBadge.addEventListener("click", openGitHubModal);
  githubModalCloseBtn.addEventListener("click", closeGitHubModal);
  githubModalOverlay.addEventListener("click", (e) => {
    if (e.target === githubModalOverlay) closeGitHubModal();
  });
  ghTokenSaveBtn.addEventListener("click", saveGitHubConfig);
  ghTokenClearBtn.addEventListener("click", clearGitHubConfig);
  const githubConfigForm = document.getElementById("github-config-form");
  if (githubConfigForm) {
    githubConfigForm.addEventListener("submit", (e) => {
      e.preventDefault();
      saveGitHubConfig();
    });
  }

  const btnQrSync = document.getElementById("btn-qr-sync");
  const qrModalCloseBtn = document.getElementById("qr-modal-close-btn");
  const qrModalOverlay = document.getElementById("qr-modal-overlay");
  if (btnQrSync) btnQrSync.addEventListener("click", openQRModal);
  if (qrModalCloseBtn) qrModalCloseBtn.addEventListener("click", closeQRModal);
  if (qrModalOverlay) {
    qrModalOverlay.addEventListener("click", (e) => {
      if (e.target === qrModalOverlay) closeQRModal();
    });
  }

  btnExport.addEventListener("click", exportEvents);

  // Category Management Listeners
  const btnManageCategories = document.getElementById("btn-manage-categories");
  const btnOpenCategoryMgr = document.getElementById("btn-open-category-mgr");
  const categoryModalOverlay = document.getElementById("category-modal-overlay");
  const categoryModalCloseBtn = document.getElementById("category-modal-close-btn");
  const addCategoryForm = document.getElementById("add-category-form");
  const newCategoryColorInput = document.getElementById("new-category-color");

  if (btnManageCategories) btnManageCategories.addEventListener("click", openCategoryModal);
  if (btnOpenCategoryMgr) btnOpenCategoryMgr.addEventListener("click", openCategoryModal);
  if (categoryModalCloseBtn) categoryModalCloseBtn.addEventListener("click", closeCategoryModal);
  if (categoryModalOverlay) {
    categoryModalOverlay.addEventListener("click", (e) => {
      if (e.target === categoryModalOverlay) closeCategoryModal();
    });
  }

  if (addCategoryForm) {
    addCategoryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("new-category-name");
      if (!nameInput) return;
      const name = nameInput.value.trim();
      const color = newCategoryColorInput ? newCategoryColorInput.value : "#6366f1";
      if (name) {
        addCategory(name, color);
        nameInput.value = "";
      }
    });
  }

  // Quick Color Swatch Pickers
  const swatchContainer = document.getElementById("color-swatches");
  if (swatchContainer) {
    swatchContainer.addEventListener("click", (e) => {
      const swatch = e.target.closest(".swatch");
      if (swatch) {
        const hex = swatch.getAttribute("data-color");
        if (hex && newCategoryColorInput) {
          newCategoryColorInput.value = hex;
          swatchContainer.querySelectorAll(".swatch").forEach(s => s.classList.remove("selected"));
          swatch.classList.add("selected");
        }
      }
    });
  }

  // Auto-sync cross-device (Desktop <-> Mobile) on tab focus or visibility change
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncWithGitHub(false);
    }
  });
  window.addEventListener("focus", () => syncWithGitHub(false));

  // Periodic Cloud Auto-Polling every 30 seconds
  setInterval(() => {
    if (document.visibilityState === "visible") {
      syncWithGitHub(false);
    }
  }, 30000);
}

// Helper: Smart two-way merge of local events and remote events
function mergeEvents(localEvents = {}, remoteEvents = {}, deletedIds = []) {
  const merged = { ...localEvents };
  const deletedSet = new Set(deletedIds);

  if (!remoteEvents || typeof remoteEvents !== "object" || Array.isArray(remoteEvents)) {
    return merged;
  }

  Object.keys(remoteEvents).forEach(dateKey => {
    const remoteList = remoteEvents[dateKey];
    if (!Array.isArray(remoteList)) return;

    if (!merged[dateKey]) {
      merged[dateKey] = [];
    }

    const existingIds = new Set(merged[dateKey].map(e => e.id).filter(Boolean));
    const existingTitles = new Set(merged[dateKey].map(e => `${e.title}_${e.time}`));

    remoteList.forEach(rItem => {
      // Skip if event was explicitly deleted locally
      if (rItem.id && deletedSet.has(rItem.id)) return;

      // Check if already present by ID or title+time
      const isPresentById = rItem.id && existingIds.has(rItem.id);
      const isPresentBySignature = !rItem.id && existingTitles.has(`${rItem.title}_${rItem.time}`);

      if (!isPresentById && !isPresentBySignature) {
        merged[dateKey].push(rItem);
        if (rItem.id) existingIds.add(rItem.id);
      }
    });

    if (merged[dateKey].length === 0) {
      delete merged[dateKey];
    }
  });

  return merged;
}

// Load Events from LocalStorage first, then merge with events.json / GitHub Cloud
async function loadEventsFromJSON() {
  if (jsonBadge) {
    jsonBadge.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Syncing...`;
  }

  // 1. Always load existing LocalStorage state first so local edits are never lost
  let localEvents = {};
  const savedEventsStr = localStorage.getItem("calendar_2026_events");
  if (savedEventsStr) {
    try {
      localEvents = JSON.parse(savedEventsStr);
    } catch (e) {
      console.error("Failed to parse local events JSON", e);
    }
  }

  let deletedIds = [];
  try {
    deletedIds = JSON.parse(localStorage.getItem("calendar_2026_deleted_ids") || "[]");
  } catch (e) {}

  let fetchedEvents = null;
  let loadedRemote = false;
  const ghRepo = localStorage.getItem("gh_repo_name") || "ahmadzabilalbar/cal";
  const ghToken = localStorage.getItem("gh_pat_token");

  // Strategy 1: GitHub REST API (if PAT Token configured)
  if (ghToken && ghRepo) {
    try {
      const apiRes = await fetch(`https://api.github.com/repos/${ghRepo}/contents/events.json?t=${Date.now()}`, {
        headers: { "Authorization": `Bearer ${ghToken}` }
      });
      if (apiRes.ok) {
        const fileData = await apiRes.json();
        const contentStr = decodeURIComponent(escape(atob(fileData.content.replace(/\s/g, ''))));
        fetchedEvents = JSON.parse(contentStr);
        loadedRemote = true;
        if (jsonBadge) {
          jsonBadge.innerHTML = `<i class="fa-brands fa-github"></i> Cloud Synced (GH API)`;
          jsonBadge.title = `Synced from ${ghRepo} via GitHub API`;
        }
      }
    } catch (e) {
      console.warn("GitHub API fetch failed, trying fallbacks", e);
    }
  }

  // Strategy 2: GitHub Raw URL (Enables Mobile to read Desktop events without PAT token!)
  if (!loadedRemote && ghRepo) {
    try {
      const rawRes = await fetch(`https://raw.githubusercontent.com/${ghRepo}/main/events.json?t=${Date.now()}`);
      if (rawRes.ok) {
        fetchedEvents = await rawRes.json();
        loadedRemote = true;
        if (jsonBadge) {
          jsonBadge.innerHTML = `<i class="fa-brands fa-github"></i> Cloud Synced (GitHub)`;
          jsonBadge.title = `Synced live from https://raw.githubusercontent.com/${ghRepo}/main/events.json`;
        }
      }
    } catch (e) {
      console.warn("GitHub raw fetch failed, trying local fallback", e);
    }
  }

  // Strategy 3: Relative HTTP Path (Local web server / GitHub Pages relative)
  if (!loadedRemote && window.location.protocol !== 'file:') {
    try {
      const response = await fetch("events.json?" + Date.now());
      if (response.ok) {
        fetchedEvents = await response.json();
        loadedRemote = true;
        if (jsonBadge) {
          jsonBadge.innerHTML = `<i class="fa-solid fa-check"></i> JSON Loaded`;
          jsonBadge.title = "Loaded from events.json via local web server";
        }
      }
    } catch (err) {
      console.warn("Could not fetch relative events.json", err);
    }
  }

  // 2. Perform Smart Two-Way Merge between local events and remote events
  if (loadedRemote && fetchedEvents && typeof fetchedEvents === "object" && !Array.isArray(fetchedEvents)) {
    events = mergeEvents(localEvents, fetchedEvents, deletedIds);
  } else if (Object.keys(localEvents).length > 0) {
    events = localEvents;
    if (jsonBadge) {
      jsonBadge.innerHTML = `<i class="fa-solid fa-file-code"></i> JSON Active (Local)`;
      jsonBadge.title = "Running from localStorage";
    }
  } else {
    // Strategy 4: Initialize Default sample events only if local & remote are empty
    events = {
      "2026-07-22": [
        {
          "id": "evt_1721635200000_init1",
          "title": "Kedah Digital Economy Briefing",
          "time": "10:00",
          "category": "Meeting",
          "description": "Briefing on smart state initiative and technology adoption in Kedah.",
          "priority": "High",
          "created_at": "2026-07-22T08:00:00Z"
        }
      ],
      "2026-08-31": [
        {
          "id": "evt_1725062400000_init2",
          "title": "National Day Community Parade",
          "time": "08:00",
          "category": "Important",
          "description": "Hari Kebangsaan celebrations and local community gathering.",
          "priority": "Medium",
          "created_at": "2026-07-22T08:00:00Z"
        }
      ]
    };
    if (jsonBadge) {
      jsonBadge.innerHTML = `<i class="fa-solid fa-file-code"></i> JSON Ready (Local)`;
      jsonBadge.title = "Initialized default events locally";
    }
  }

  // Save merged result back to localStorage
  localStorage.setItem("calendar_2026_events", JSON.stringify(events));

  // If drawer is currently open, refresh drawer content
  if (eventDrawer && eventDrawer.classList.contains("active") && selectedDateStr) {
    renderDrawerEvents();
  }
}

// Theme Management
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("calendar_theme", theme);
  
  const icon = themeToggle.querySelector("i");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  setTheme(currentTheme === "dark" ? "light" : "dark");
}

// Fast Helper: Format Date key as YYYY-MM-DD
function formatDateKey(year, monthIndex, day) {
  const mm = monthIndex < 9 ? `0${monthIndex + 1}` : `${monthIndex + 1}`;
  const dd = day < 10 ? `0${day}` : `${day}`;
  return `${year}-${mm}-${dd}`;
}

// View Switching & Mode Routing
function setViewMode(mode) {
  currentViewMode = mode;
  localStorage.setItem("calendar_view_mode", mode);
  renderView();
}

function renderView() {
  if (viewModeToggle) {
    viewModeToggle.querySelectorAll(".view-btn").forEach(btn => {
      const v = btn.getAttribute("data-view");
      if (v === currentViewMode) btn.classList.add("active");
      else btn.classList.remove("active");
    });
  }

  if (currentViewMode === "year") {
    if (viewNavBar) viewNavBar.style.display = "none";
    if (yearGridContainer) yearGridContainer.style.display = "grid";
    if (monthViewContainer) monthViewContainer.style.display = "none";
    if (weekViewContainer) weekViewContainer.style.display = "none";
    renderYearView();
  } else if (currentViewMode === "month") {
    if (viewNavBar) viewNavBar.style.display = "flex";
    if (monthSelectDropdown) {
      monthSelectDropdown.style.display = "inline-block";
      monthSelectDropdown.value = currentViewDate.getMonth();
    }
    if (yearGridContainer) yearGridContainer.style.display = "none";
    if (monthViewContainer) monthViewContainer.style.display = "block";
    if (weekViewContainer) weekViewContainer.style.display = "none";

    if (viewPeriodLabel) {
      viewPeriodLabel.textContent = `${MONTH_NAMES[currentViewDate.getMonth()]} ${currentViewDate.getFullYear()}`;
    }
    renderMonthView();
  } else if (currentViewMode === "week") {
    if (viewNavBar) viewNavBar.style.display = "flex";
    if (monthSelectDropdown) monthSelectDropdown.style.display = "none";
    if (yearGridContainer) yearGridContainer.style.display = "none";
    if (monthViewContainer) monthViewContainer.style.display = "none";
    if (weekViewContainer) weekViewContainer.style.display = "block";

    const startOfWeek = getStartOfWeek(currentViewDate);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);

    const startStr = startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    if (viewPeriodLabel) {
      viewPeriodLabel.textContent = `${startStr} – ${endStr}`;
    }
    renderWeekView();
  }
}

function navigatePrev() {
  if (currentViewMode === "month") {
    currentViewDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() - 1, 1);
  } else if (currentViewMode === "week") {
    currentViewDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), currentViewDate.getDate() - 7);
  }
  renderView();
}

function navigateNext() {
  if (currentViewMode === "month") {
    currentViewDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth() + 1, 1);
  } else if (currentViewMode === "week") {
    currentViewDate = new Date(currentViewDate.getFullYear(), currentViewDate.getMonth(), currentViewDate.getDate() + 7);
  }
  renderView();
}

function getStartOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  d.setHours(0, 0, 0, 0);
  return d;
}

function renderYearView() {
  renderCalendar();
}

// Optimized Batched Calendar Rendering using DocumentFragment
function renderCalendar() {
  const fragment = document.createDocumentFragment();
  const systemTodayStr = getSystemTodayString();

  for (let m = 0; m < 12; m++) {
    const monthCard = document.createElement("div");
    monthCard.className = "month-card";
    monthCard.setAttribute("data-month", m);

    // Count events in this month
    let monthEventsCount = 0;
    const daysInMonth = new Date(YEAR, m + 1, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = formatDateKey(YEAR, m, d);
      if (events[dateKey] && events[dateKey].length > 0) {
        monthEventsCount += events[dateKey].length;
      }
    }

    // Month Header
    const headerDiv = document.createElement("div");
    headerDiv.className = "month-header";
    headerDiv.innerHTML = `
      <h2 class="month-name">${MONTH_NAMES[m]}</h2>
      ${monthEventsCount > 0 ? `<span class="month-notes-count">${monthEventsCount} event${monthEventsCount > 1 ? 's' : ''}</span>` : ''}
    `;
    monthCard.appendChild(headerDiv);

    // Weekday Labels
    const weekdaysDiv = document.createElement("div");
    weekdaysDiv.className = "weekdays-grid";
    WEEKDAY_NAMES.forEach((dayName, index) => {
      const label = document.createElement("div");
      label.className = "weekday-label" + (index === 5 || index === 6 ? " weekend" : "");
      label.textContent = dayName[0];
      weekdaysDiv.appendChild(label);
    });
    monthCard.appendChild(weekdaysDiv);

    // Days Grid
    const daysDiv = document.createElement("div");
    daysDiv.className = "days-grid";

    // Starting offset blanks
    const firstDayOfWeek = new Date(YEAR, m, 1).getDay();
    for (let b = 0; b < firstDayOfWeek; b++) {
      const blank = document.createElement("div");
      blank.className = "day-cell empty-cell";
      daysDiv.appendChild(blank);
    }

    // Day Cells Generation
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = formatDateKey(YEAR, m, d);
      const weekdayOfDate = (firstDayOfWeek + d - 1) % 7;
      
      const dayCell = document.createElement("div");
      let cellClasses = "day-cell";
      
      // Kedah Weekend: Friday (5) & Saturday (6)
      if (weekdayOfDate === 5 || weekdayOfDate === 6) cellClasses += " weekend";
      if (dateKey === systemTodayStr) cellClasses += " today";
      if (events[dateKey] && events[dateKey].length > 0) cellClasses += " has-event";
      
      if (HOLIDAYS[dateKey]) {
        cellClasses += " has-holiday";
        dayCell.setAttribute("title", HOLIDAYS[dateKey]);
      }

      dayCell.className = cellClasses;
      dayCell.textContent = d;
      dayCell.setAttribute("data-date", dateKey);

      daysDiv.appendChild(dayCell);
    }

    // Fill remaining blanks to 42 cells total for consistent monthly grid heights
    const totalCells = firstDayOfWeek + daysInMonth;
    const remainderCells = 42 - totalCells;
    for (let r = 0; r < remainderCells; r++) {
      const blank = document.createElement("div");
      blank.className = "day-cell empty-cell";
      daysDiv.appendChild(blank);
    }

    monthCard.appendChild(daysDiv);
    fragment.appendChild(monthCard);
  }

  // Single-pass DOM replacement to eliminate layout thrashing
  yearGridContainer.innerHTML = "";
  yearGridContainer.appendChild(fragment);
}

function renderMonthView() {
  if (!monthViewContainer) return;
  const m = currentViewDate.getMonth();
  const y = currentViewDate.getFullYear();
  const systemTodayStr = getSystemTodayString();

  const monthGrid = document.createElement("div");
  monthGrid.className = "month-view-grid";

  // Weekday Headers
  const headerGrid = document.createElement("div");
  headerGrid.className = "month-view-header-grid";
  WEEKDAY_NAMES.forEach((dayName, idx) => {
    const dayHeader = document.createElement("div");
    dayHeader.className = "month-view-header-day" + (idx === 5 || idx === 6 ? " weekend" : "");
    dayHeader.textContent = dayName;
    headerGrid.appendChild(dayHeader);
  });
  monthGrid.appendChild(headerGrid);

  // Days Grid
  const daysGrid = document.createElement("div");
  daysGrid.className = "month-view-days-grid";

  const firstDayIndex = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const prevMonthDays = new Date(y, m, 0).getDate();

  // Blanks for previous month
  for (let b = firstDayIndex - 1; b >= 0; b--) {
    const prevDayNum = prevMonthDays - b;
    const blank = document.createElement("div");
    blank.className = "month-day-cell empty-cell";
    blank.style.opacity = "0.3";
    blank.innerHTML = `<div class="month-day-number"><span>${prevDayNum}</span></div>`;
    daysGrid.appendChild(blank);
  }

  // Days of current month
  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = formatDateKey(y, m, d);
    const dayOfWeek = (firstDayIndex + d - 1) % 7;
    const dayCell = document.createElement("div");
    let classes = "month-day-cell";

    if (dayOfWeek === 5 || dayOfWeek === 6) classes += " weekend";
    if (dateKey === systemTodayStr) classes += " today";
    dayCell.className = classes;
    dayCell.setAttribute("data-date", dateKey);

    let cellHTML = `<div class="month-day-number">
      <span>${d}</span>
      ${dateKey === systemTodayStr ? '<span class="today-pill">TODAY</span>' : ''}
    </div>`;

    if (HOLIDAYS[dateKey]) {
      cellHTML += `<div class="month-holiday-badge" title="${escapeHTML(HOLIDAYS[dateKey])}">
        <i class="fa-solid fa-award"></i> ${escapeHTML(HOLIDAYS[dateKey])}
      </div>`;
    }

    const dayEvts = events[dateKey] || [];
    if (dayEvts.length > 0) {
      const maxPills = 3;
      const visibleEvts = dayEvts.slice(0, maxPills);
      visibleEvts.forEach(evt => {
        const catObj = categories.find(c => c.name === evt.category);
        const catColor = catObj ? catObj.color : '#6366f1';
        const bgRgba = hexToRgba(catColor, 0.2);
        const timeBadge = evt.time ? formatTime(evt.time) + ' ' : '';
        cellHTML += `<div class="month-event-pill" data-id="${evt.id}" style="background:${bgRgba}; color:${catColor};" title="Edit: ${escapeHTML(evt.title)}">
          <i class="fa-solid fa-circle" style="font-size:0.45rem; flex-shrink:0;"></i>
          <span>${timeBadge}${escapeHTML(evt.title)}</span>
        </div>`;
      });

      if (dayEvts.length > maxPills) {
        cellHTML += `<div class="month-more-events">+${dayEvts.length - maxPills} more</div>`;
      }
    }

    dayCell.innerHTML = cellHTML;

    // Attach Day cell & Event pill click handlers
    dayCell.addEventListener("click", (e) => {
      const pill = e.target.closest(".month-event-pill");
      openDrawer(dateKey);
      if (pill) {
        const evtId = pill.getAttribute("data-id");
        const evtObj = (events[dateKey] || []).find(item => item.id === evtId);
        if (evtObj) startEditEvent(evtObj);
      }
    });

    daysGrid.appendChild(dayCell);
  }

  // Trailing blanks for remaining grid cells
  const totalRendered = firstDayIndex + daysInMonth;
  const totalCellsNeeded = Math.ceil(totalRendered / 7) * 7;
  const nextMonthBlanks = totalCellsNeeded - totalRendered;
  for (let n = 1; n <= nextMonthBlanks; n++) {
    const blank = document.createElement("div");
    blank.className = "month-day-cell empty-cell";
    blank.style.opacity = "0.3";
    blank.innerHTML = `<div class="month-day-number"><span>${n}</span></div>`;
    daysGrid.appendChild(blank);
  }

  monthGrid.appendChild(daysGrid);
  monthViewContainer.innerHTML = "";
  monthViewContainer.appendChild(monthGrid);
}

function renderWeekView() {
  if (!weekViewContainer) return;
  const startOfWeek = getStartOfWeek(currentViewDate);
  const systemTodayStr = getSystemTodayString();

  const weekGrid = document.createElement("div");
  weekGrid.className = "week-view-grid";

  for (let i = 0; i < 7; i++) {
    const colDate = new Date(startOfWeek);
    colDate.setDate(colDate.getDate() + i);

    const year = colDate.getFullYear();
    const month = colDate.getMonth();
    const dateNum = colDate.getDate();
    const dateKey = formatDateKey(year, month, dateNum);
    const dayOfWeek = colDate.getDay();

    const columnEl = document.createElement("div");
    let colClasses = "week-day-column";
    if (dateKey === systemTodayStr) colClasses += " today";
    columnEl.className = colClasses;

    const dayName = WEEKDAY_NAMES[dayOfWeek];
    const isWeekend = (dayOfWeek === 5 || dayOfWeek === 6);

    let colHTML = `
      <div class="week-day-header">
        <div class="week-day-name ${isWeekend ? 'weekend' : ''}">${dayName}</div>
        <div class="week-day-date">${dateNum}</div>
      </div>
    `;

    if (HOLIDAYS[dateKey]) {
      colHTML += `
        <div class="week-holiday-banner" title="${escapeHTML(HOLIDAYS[dateKey])}">
          <i class="fa-solid fa-award"></i> ${escapeHTML(HOLIDAYS[dateKey])}
        </div>
      `;
    }

    colHTML += `<div class="week-events-list">`;
    const dayEvts = events[dateKey] || [];
    if (dayEvts.length > 0) {
      dayEvts.forEach(evt => {
        const catObj = categories.find(c => c.name === evt.category);
        const catColor = catObj ? catObj.color : '#6366f1';
        const safeCat = evt.category || 'Meeting';
        const timeHTML = evt.time ? `<span class="event-time-badge"><i class="fa-regular fa-clock"></i> ${formatTime(evt.time)}</span>` : '';
        const catBadge = `<span class="cat-badge cat-${safeCat.replace(/\s+/g, '_')}">${escapeHTML(safeCat)}</span>`;
        const descHTML = evt.description ? `<div style="font-size:0.72rem; color:var(--text-muted); text-overflow:ellipsis; overflow:hidden; white-space:nowrap; margin-top:2px;">${escapeHTML(evt.description)}</div>` : '';

        colHTML += `
          <div class="week-event-card" style="border-left: 3px solid ${catColor};" data-date="${dateKey}" data-id="${evt.id}">
            <div class="week-event-title">${escapeHTML(evt.title)}</div>
            <div class="week-event-meta">
              ${catBadge}
              ${timeHTML}
            </div>
            ${descHTML}
          </div>
        `;
      });
    } else {
      colHTML += `<div style="font-size:0.75rem; color:var(--text-muted); text-align:center; padding:1.5rem 0.5rem; font-style:italic;">No events</div>`;
    }
    colHTML += `</div>`;

    colHTML += `
      <button class="week-add-event-btn" data-date="${dateKey}">
        <i class="fa-solid fa-plus"></i> Add Event
      </button>
    `;

    columnEl.innerHTML = colHTML;

    columnEl.querySelectorAll(".week-event-card").forEach(card => {
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        openDrawer(dateKey);
        const evtId = card.getAttribute("data-id");
        const evtObj = (events[dateKey] || []).find(item => item.id === evtId);
        if (evtObj) startEditEvent(evtObj);
      });
    });

    const addBtn = columnEl.querySelector(".week-add-event-btn");
    if (addBtn) {
      addBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openDrawer(dateKey);
      });
    }

    weekGrid.appendChild(columnEl);
  }

  weekViewContainer.innerHTML = "";
  weekViewContainer.appendChild(weekGrid);
}

// Get system's today string in YYYY-MM-DD format
function getSystemTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Jump directly to today's date
function jumpToToday() {
  const now = new Date();
  currentViewDate = now.getFullYear() === YEAR ? now : new Date(YEAR, 6, 22);

  if (currentViewMode === "year") {
    const todayStr = getSystemTodayString();
    let dayElement = document.querySelector(`[data-date="${todayStr}"]`);
    
    if (!dayElement) {
      const simToday = "2026-07-22";
      dayElement = document.querySelector(`[data-date="${simToday}"]`);
    }

    if (dayElement) {
      dayElement.scrollIntoView({ behavior: "smooth", block: "center" });
      dayElement.classList.add("today-flash");
      openDrawer(dayElement.getAttribute("data-date"));
      setTimeout(() => dayElement.classList.remove("today-flash"), 1200);
    } else {
      alert("Today is outside 2026 calendar range.");
    }
  } else {
    renderView();
    const todayStr = getSystemTodayString();
    openDrawer(todayStr);
  }
}

// Drawer Management
function openDrawer(dateKey) {
  selectedDateStr = dateKey;
  const [y, m, d] = dateKey.split("-").map(Number);
  const dateObj = new Date(y, m - 1, d);
  
  drawerDateTitle.textContent = dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  drawerDayName.textContent = dateObj.toLocaleDateString('en-US', { weekday: 'long' });

  // Holiday status
  if (HOLIDAYS[dateKey]) {
    drawerHolidayBanner.style.display = "block";
    drawerHolidayText.textContent = HOLIDAYS[dateKey];
  } else {
    drawerHolidayBanner.style.display = "none";
  }

  renderDrawerEvents();

  drawerOverlay.classList.add("active");
  eventDrawer.classList.add("active");
  setTimeout(() => eventTitleInput.focus(), 150);
}

function closeDrawer() {
  drawerOverlay.classList.remove("active");
  eventDrawer.classList.remove("active");
  resetEventForm();
}

function startEditEvent(item) {
  editingEventId = item.id;
  eventTitleInput.value = item.title || "";
  eventTimeInput.value = item.time || "";
  if (item.category && categories.some(c => c.name === item.category)) {
    eventCategoryInput.value = item.category;
  }
  eventDescriptionInput.value = item.description || "";

  if (formHeadingTitle) formHeadingTitle.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Edit Event Details`;
  if (btnSaveEvent) btnSaveEvent.innerHTML = `<i class="fa-solid fa-check"></i> Update Event`;
  if (btnCancelEdit) btnCancelEdit.style.display = "inline-flex";

  eventTitleInput.focus();
  eventTitleInput.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetEventForm() {
  editingEventId = "";
  addEventForm.reset();
  if (formHeadingTitle) formHeadingTitle.innerHTML = `<i class="fa-solid fa-plus"></i> Add Event Details`;
  if (btnSaveEvent) btnSaveEvent.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Event (JSON)`;
  if (btnCancelEdit) btnCancelEdit.style.display = "none";
}

function renderDrawerEvents() {
  const dayEvents = events[selectedDateStr] || [];

  if (dayEvents.length === 0) {
    drawerEventItems.innerHTML = `<div class="no-events-msg">No events scheduled for this day yet. Fill the form below to plan.</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  dayEvents.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "event-item";

    const catClass = 'cat-' + (item.category || 'Meeting');
    const timeHTML = item.time ? `<span class="event-time-badge"><i class="fa-regular fa-clock"></i> ${formatTime(item.time)}</span>` : '';
    const catHTML = item.category ? `<span class="cat-badge ${catClass}">${escapeHTML(item.category)}</span>` : '';
    const descHTML = item.description ? `<div class="event-desc-text">${escapeHTML(item.description)}</div>` : '';

    itemDiv.innerHTML = `
      <div class="event-details" style="flex-grow: 1;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <span class="event-text" style="font-weight: 600;">${escapeHTML(item.title)}</span>
        </div>
        <div class="event-meta">
          ${catHTML}
          ${timeHTML}
        </div>
        ${descHTML}
      </div>
      <div style="display: flex; align-items: center; gap: 0.25rem;">
        <button class="edit-event-btn" data-id="${item.id}" title="Edit event">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button class="delete-event-btn" data-id="${item.id}" title="Delete event">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;

    itemDiv.querySelector(".edit-event-btn").addEventListener("click", () => startEditEvent(item));
    itemDiv.querySelector(".delete-event-btn").addEventListener("click", () => deleteEvent(item.id));
    fragment.appendChild(itemDiv);
  });

  drawerEventItems.innerHTML = "";
  drawerEventItems.appendChild(fragment);
}

// Add / Edit Event Handler
function handleAddEvent(e) {
  e.preventDefault();
  
  const title = eventTitleInput.value.trim();
  if (!title) return;

  const time = eventTimeInput ? eventTimeInput.value : "";
  const category = eventCategoryInput ? eventCategoryInput.value : "Meeting";
  const description = eventDescriptionInput ? eventDescriptionInput.value.trim() : "";

  if (!events[selectedDateStr]) {
    events[selectedDateStr] = [];
  }

  if (editingEventId) {
    const targetEvt = events[selectedDateStr].find(item => item.id === editingEventId);
    if (targetEvt) {
      targetEvt.title = title;
      targetEvt.time = time;
      targetEvt.category = category;
      targetEvt.description = description;
      targetEvt.updated_at = new Date().toISOString();
    }
  } else {
    const newEvent = {
      id: 'evt_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9),
      title: title,
      time: time,
      category: category,
      description: description,
      created_at: new Date().toISOString()
    };
    events[selectedDateStr].push(newEvent);
  }
  
  saveState();
  renderDrawerEvents();
  renderView();
  resetEventForm();
}

function deleteEvent(eventId) {
  if (!events[selectedDateStr]) return;

  const targetEvt = events[selectedDateStr].find(item => item.id === eventId);
  const eventTitle = targetEvt ? targetEvt.title : "this event";

  // Require explicit confirmation before deleting event
  if (!confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
    return;
  }

  events[selectedDateStr] = events[selectedDateStr].filter(item => item.id !== eventId);
  
  if (events[selectedDateStr].length === 0) {
    delete events[selectedDateStr];
  }

  // Record deletion tombstone to prevent deleted events from reappearing during cloud sync
  try {
    const deletedList = JSON.parse(localStorage.getItem("calendar_2026_deleted_ids") || "[]");
    if (!deletedList.includes(eventId)) {
      deletedList.push(eventId);
      localStorage.setItem("calendar_2026_deleted_ids", JSON.stringify(deletedList));
    }
  } catch (e) {
    console.warn("Could not record deleted event ID", e);
  }

  saveState();
  renderDrawerEvents();
  renderView();
}

// Sync with GitHub events.json
async function syncWithGitHub(showNotice = false) {
  await loadEventsFromJSON();
  renderView();
  if (showNotice) {
    alert("Synced! Latest events loaded from events.json.");
  }
}

// GitHub Modal Handlers
function openGitHubModal() {
  githubModalOverlay.classList.add("active");
}

function closeGitHubModal() {
  githubModalOverlay.classList.remove("active");
}

function saveGitHubConfig() {
  const repo = ghRepoInput.value.trim();
  const token = ghTokenInput.value.trim();
  
  if (!repo) {
    alert("Please enter a repository name (e.g. owner/repo).");
    return;
  }

  localStorage.setItem("gh_repo_name", repo);
  if (token) {
    localStorage.setItem("gh_pat_token", token);
    alert("GitHub settings saved! Changes to events will now auto-commit directly to GitHub.");
  } else {
    localStorage.removeItem("gh_pat_token");
    alert("Repository saved. Add a PAT token if you want automatic browser-to-GitHub commits.");
  }

  closeGitHubModal();
  saveState();
}

function clearGitHubConfig() {
  localStorage.removeItem("gh_pat_token");
  ghTokenInput.value = "";
  alert("GitHub Token cleared.");
}

// Mobile QR Sync Handlers
function openQRModal() {
  const token = localStorage.getItem("gh_pat_token");
  const repo = localStorage.getItem("gh_repo_name") || "ahmadzabilalbar/cal";
  const qrModalOverlay = document.getElementById("qr-modal-overlay");

  if (!token) {
    alert("Please configure your GitHub Access Token first to pair mobile devices!");
    openGitHubModal();
    return;
  }

  let baseUrl = window.location.href.split('#')[0];
  if (baseUrl.startsWith("file://")) {
    baseUrl = `https://ahmadzabilalbar.github.io/cal/`;
  }

  const magicLink = `${baseUrl}#token=${encodeURIComponent(token)}&repo=${encodeURIComponent(repo)}`;
  
  const qrImg = document.getElementById("qr-code-img");
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(magicLink)}`;
  }

  const copyBtn = document.getElementById("copy-sync-link-btn");
  if (copyBtn) {
    copyBtn.onclick = () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(magicLink).then(() => {
          alert("Magic Sync link copied! Open or send this link on your mobile browser.");
        }).catch(() => {
          prompt("Copy this Magic Sync link to open on mobile:", magicLink);
        });
      } else {
        prompt("Copy this Magic Sync link to open on mobile:", magicLink);
      }
    };
  }

  if (qrModalOverlay) qrModalOverlay.classList.add("active");
}

function closeQRModal() {
  const qrModalOverlay = document.getElementById("qr-modal-overlay");
  if (qrModalOverlay) qrModalOverlay.classList.remove("active");
}

// LocalStorage & GitHub API Persistence
async function saveState() {
  const jsonStr = JSON.stringify(events, null, 2);
  localStorage.setItem("calendar_2026_events", jsonStr);

  const ghToken = localStorage.getItem("gh_pat_token");
  const ghRepo = localStorage.getItem("gh_repo_name") || "ahmadzabilalbar/cal";

  if (ghToken) {
    if (jsonBadge) {
      jsonBadge.className = "json-badge";
      jsonBadge.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Committing to GH...`;
    }
    try {
      await pushToGitHubAPI(ghRepo, ghToken, jsonStr);
      if (jsonBadge) {
        jsonBadge.className = "json-badge badge-success";
        jsonBadge.innerHTML = `<i class="fa-brands fa-github"></i> Pushed to GitHub`;
        jsonBadge.title = `Successfully committed events.json to GitHub (${ghRepo})`;
      }
    } catch (ghErr) {
      console.error("GitHub API commit error:", ghErr);
      if (jsonBadge) {
        if (ghErr.message.includes("403") || ghErr.message.includes("Resource not accessible")) {
          jsonBadge.className = "json-badge badge-error";
          jsonBadge.innerHTML = `<i class="fa-solid fa-key"></i> 403 Token Error (Click to Fix)`;
          jsonBadge.title = "403 Forbidden: Token lacks repo write permissions. Click here to open GitHub setup and fix it!";
        } else {
          jsonBadge.className = "json-badge badge-warning";
          jsonBadge.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> GH Sync Error (Local Saved)`;
          jsonBadge.title = `Sync Error: ${ghErr.message}. Events are safely preserved locally. Click to configure GitHub token.`;
        }
      }
    }
  } else if (jsonBadge) {
    jsonBadge.className = "json-badge badge-success";
    jsonBadge.innerHTML = `<i class="fa-solid fa-file-code"></i> JSON Saved (Local)`;
    jsonBadge.title = "Events saved locally in browser storage. Click to connect GitHub cloud sync.";
  }
}

async function pushToGitHubAPI(repo, token, contentStr) {
  const url = `https://api.github.com/repos/${repo}/contents/events.json`;
  
  let sha = "";
  try {
    const getRes = await fetch(url, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (getRes.ok) {
      const fileData = await getRes.json();
      sha = fileData.sha;
    }
  } catch (e) {}

  const encodedContent = btoa(unescape(encodeURIComponent(contentStr)));

  const bodyPayload = {
    message: "Update events.json via Calendar web app",
    content: encodedContent
  };
  if (sha) bodyPayload.sha = sha;

  const putRes = await fetch(url, {
    method: "PUT",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bodyPayload)
  });

  if (!putRes.ok) {
    const errData = await putRes.json().catch(() => ({}));
    const errMsg = errData.message || `HTTP ${putRes.status} Error`;
    if (putRes.status === 403 || errMsg.includes("Resource not accessible")) {
      throw new Error(`403 Forbidden: Resource not accessible by personal access token. Token needs 'repo' scope or 'Contents: Read & Write' permission.`);
    }
    throw new Error(errMsg);
  }
}

// Global Search & Filtering
function handleSearch() {
  const query = globalSearchInput.value.trim().toLowerCase();
  if (!query) return;

  searchResultsContainer.innerHTML = "";
  let matches = [];

  // Search holidays
  Object.keys(HOLIDAYS).forEach(dateKey => {
    const holidayName = HOLIDAYS[dateKey];
    if (holidayName.toLowerCase().includes(query)) {
      matches.push({
        date: dateKey,
        title: holidayName,
        type: "holiday"
      });
    }
  });

  // Search user events
  Object.keys(events).forEach(dateKey => {
    events[dateKey].forEach(evt => {
      const matchTitle = evt.title && evt.title.toLowerCase().includes(query);
      const matchCategory = evt.category && evt.category.toLowerCase().includes(query);
      const matchDesc = evt.description && evt.description.toLowerCase().includes(query);
      if (matchTitle || matchCategory || matchDesc) {
        matches.push({
          date: dateKey,
          title: evt.title,
          time: evt.time,
          category: evt.category,
          description: evt.description,
          type: "event",
          id: evt.id
        });
      }
    });
  });

  if (matches.length > 0) {
    matches.sort((a, b) => a.date.localeCompare(b.date));
    const fragment = document.createDocumentFragment();

    matches.forEach(match => {
      const matchDiv = document.createElement("div");
      matchDiv.className = "search-result-item";
      matchDiv.setAttribute("data-date", match.date);
      
      const [y, m, d] = match.date.split("-").map(Number);
      const dateLabel = new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const catPill = match.category ? `<span class="cat-badge cat-${match.category}" style="margin-left:8px; font-size:0.65rem;">${escapeHTML(match.category)}</span>` : '';

      matchDiv.innerHTML = `
        <div>
          <span class="result-date-badge">${dateLabel}</span>
          ${catPill}
          <span style="margin-left: 10px; font-size: 0.85rem; font-weight: 500;">${escapeHTML(match.title)}</span>
          ${match.description ? `<div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">${escapeHTML(match.description)}</div>` : ''}
        </div>
        <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 400; color: ${match.type === 'holiday' ? '#fbbf24' : 'var(--accent-color)'};">
          <i class="${match.type === 'holiday' ? 'fa-solid fa-umbrella-beach' : 'fa-regular fa-calendar-check'}"></i> ${match.type}
        </span>
      `;

      fragment.appendChild(matchDiv);
    });

    searchResultsContainer.appendChild(fragment);
  } else {
    searchResultsContainer.innerHTML = `<div style="text-align:center; padding:3rem; color:var(--text-muted);">No matching holidays or events found for "${escapeHTML(query)}".</div>`;
  }

  openSearchModal();
}

function openSearchModal() {
  searchModalOverlay.classList.add("active");
}

function closeSearchModal() {
  searchModalOverlay.classList.remove("active");
  globalSearchInput.value = "";
}

// Export Events JSON File
function exportEvents() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(events, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `events.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// Helpers & Utilities
function escapeHTML(str) {
  return String(str).replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function formatTime(timeStr) {
  if (!timeStr) return "";
  const [hStr, mStr] = timeStr.split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12;
  return `${h}:${mStr} ${ampm}`;
}

// Category CRUD & Management Logic
function loadCategories() {
  const saved = localStorage.getItem("calendar_2026_categories");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        categories = parsed;
      }
    } catch (e) {
      console.warn("Failed to parse stored categories", e);
    }
  }
  applyCategoryStyles();
  renderCategoryDropdown();
}

function saveCategories() {
  localStorage.setItem("calendar_2026_categories", JSON.stringify(categories));
  applyCategoryStyles();
  renderCategoryDropdown();
  renderCategoryManagerList();
}

function hexToRgba(hex, opacity = 0.2) {
  let c = (hex || "#6366f1").replace("#", "");
  if (c.length === 3) {
    c = c.split("").map(char => char + char).join("");
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) return `rgba(99, 102, 241, ${opacity})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function applyCategoryStyles() {
  let styleEl = document.getElementById("dynamic-category-styles");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamic-category-styles";
    document.head.appendChild(styleEl);
  }

  let css = "";
  categories.forEach(cat => {
    const hex = cat.color || "#6366f1";
    const className = "cat-" + cat.name.replace(/\s+/g, "_");
    css += `
      .${className} {
        background: ${hexToRgba(hex, 0.2)} !important;
        color: ${hex} !important;
      }
    `;
  });

  styleEl.textContent = css;
}

function renderCategoryDropdown() {
  if (!eventCategoryInput) return;
  const currentVal = eventCategoryInput.value;
  eventCategoryInput.innerHTML = "";
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat.name;
    opt.textContent = cat.name;
    eventCategoryInput.appendChild(opt);
  });
  if (currentVal && categories.some(c => c.name === currentVal)) {
    eventCategoryInput.value = currentVal;
  }
}

function openCategoryModal() {
  renderCategoryManagerList();
  const categoryModalOverlay = document.getElementById("category-modal-overlay");
  if (categoryModalOverlay) categoryModalOverlay.classList.add("active");
}

function closeCategoryModal() {
  const categoryModalOverlay = document.getElementById("category-modal-overlay");
  if (categoryModalOverlay) categoryModalOverlay.classList.remove("active");
}

function renderCategoryManagerList() {
  const container = document.getElementById("category-list-container");
  if (!container) return;

  if (categories.length === 0) {
    container.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); text-align:center; padding:1rem;">No categories available.</div>`;
    return;
  }

  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  categories.forEach(cat => {
    const row = document.createElement("div");
    row.className = "category-item-row";
    row.setAttribute("data-id", cat.id);

    const safeClassName = 'cat-' + cat.name.replace(/\s+/g, '_');

    row.innerHTML = `
      <div style="display:flex; align-items:center; gap:0.6rem; flex-grow:1; overflow:hidden;">
        <span class="cat-dot" style="background:${cat.color}; flex-shrink:0;"></span>
        <span class="cat-name" style="font-size:0.85rem; font-weight:500; color:var(--text-main); text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${escapeHTML(cat.name)}</span>
        <span class="cat-badge ${safeClassName}" style="font-size:0.65rem; flex-shrink:0;">Badge</span>
      </div>
      <div style="display:flex; align-items:center; gap:0.25rem; flex-shrink:0;">
        <button class="cat-action-btn edit-cat-btn" title="Edit Category"><i class="fa-solid fa-pen-to-square"></i></button>
        <button class="cat-action-btn delete-cat-btn" title="Delete Category"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    `;

    row.querySelector(".edit-cat-btn").addEventListener("click", () => startEditCategory(row, cat));
    row.querySelector(".delete-cat-btn").addEventListener("click", () => deleteCategory(cat.id));

    fragment.appendChild(row);
  });

  container.appendChild(fragment);
}

function startEditCategory(rowEl, cat) {
  rowEl.innerHTML = `
    <div style="display:flex; align-items:center; gap:0.4rem; flex-grow:1;">
      <input type="color" class="edit-cat-color" value="${cat.color}" style="width:30px; height:30px; border:none; background:none; cursor:pointer; padding:0; border-radius:4px; flex-shrink:0;">
      <input type="text" class="form-input edit-cat-name" value="${escapeHTML(cat.name)}" style="padding:0.3rem 0.5rem; font-size:0.8rem; flex-grow:1;">
    </div>
    <div style="display:flex; align-items:center; gap:0.25rem; flex-shrink:0;">
      <button class="btn btn-primary save-cat-btn" style="padding:0.25rem 0.55rem; font-size:0.75rem;"><i class="fa-solid fa-check"></i></button>
      <button class="btn cancel-cat-btn" style="padding:0.25rem 0.55rem; font-size:0.75rem;"><i class="fa-solid fa-xmark"></i></button>
    </div>
  `;

  const nameInput = rowEl.querySelector(".edit-cat-name");
  nameInput.focus();

  rowEl.querySelector(".save-cat-btn").addEventListener("click", () => {
    const newName = nameInput.value.trim();
    const newColor = rowEl.querySelector(".edit-cat-color").value;
    if (!newName) return;
    updateCategory(cat.id, newName, newColor);
  });

  rowEl.querySelector(".cancel-cat-btn").addEventListener("click", () => {
    renderCategoryManagerList();
  });
}

function addCategory(name, color) {
  const trimmed = name.trim();
  if (!trimmed) return;

  if (categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) {
    alert(`Category "${trimmed}" already exists.`);
    return;
  }

  const newCat = {
    id: "cat_" + Date.now(),
    name: trimmed,
    color: color || "#6366f1"
  };

  categories.push(newCat);
  saveCategories();
}

function updateCategory(id, newName, newColor) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;

  const oldName = cat.name;
  cat.name = newName.trim();
  cat.color = newColor;

  if (oldName !== cat.name) {
    Object.keys(events).forEach(dateKey => {
      events[dateKey].forEach(evt => {
        if (evt.category === oldName) {
          evt.category = cat.name;
        }
      });
    });
    saveState();
  }

  saveCategories();
  renderView();
  if (eventDrawer && eventDrawer.classList.contains("active")) {
    renderDrawerEvents();
  }
}

function deleteCategory(id) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;

  if (categories.length <= 1) {
    alert("You must keep at least one category.");
    return;
  }

  if (confirm(`Delete category "${cat.name}"?`)) {
    categories = categories.filter(c => c.id !== id);
    saveCategories();
  }
}

// Run init on DOMContentLoaded
window.addEventListener("DOMContentLoaded", init);
