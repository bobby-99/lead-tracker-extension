let leads = []
const inputEl = document.getElementById("input-el")
const nameEl = document.getElementById("name-el")
const ulEl = document.getElementById("ul-el")
const saveBtn = document.getElementById("save-btn")
const tabBtn = document.getElementById("tab-btn")
const deleteBtn = document.getElementById("delete-btn")
const exportBtn = document.getElementById("export-btn")

const STORAGE_KEY = "leadsTracker:v2"

// storage helpers
function loadLeads() {
    chrome.storage.local.get([STORAGE_KEY], (result) => {
        const stored = result[STORAGE_KEY];
        if (Array.isArray(stored)) {
            leads = stored;
        } else {
            leads = [];
        }
        renderLeads();
    });
}

function saveLeads() {
    chrome.storage.local.set({ [STORAGE_KEY]: leads }, () => {
        // optional: handle save completion
    });
}

// rendering
function formatTimeStamp(isoString) {
    if (!isoString) return "";
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return "";
    return d.toISOString().slice(0, 16).replace("T", " ");
}

function renderLeads() {
    if (!leads.length) {
        ulEl.innerHTML = `
        <li class="list-item empty">
        No leads saved yet.
        </li>
        `;
        return;
    }

    const itemsHtml = leads
        .map((lead, index) => {
            const displayName = lead.name && lead.name.trim()
                ? lead.name.trim()
                : lead.url;

            return `
        <li class="list-item">
        <div>
        <a href="${lead.url}" target="_blank" rel="noopener noreferrer">
        ${escapeHTML(displayName)}
        </a>
        <div class="meta">${escapeHTML(lead.url)}</div>
        <div class="meta">${formatTimeStamp(lead.createdAt)}</div>
        </div>
        <button class="delete-item" data-index="${index}">
            Remove
        </button>
        </li>
       `;
        })
        .join("");
    ulEl.innerHTML = itemsHtml;
}

// tiny escape to avoid injecting raw HTML
function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function normalizeUrl(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    if (/^https?:\/\//i.test(trimmed)) {
        return trimmed;
    }
    // default to https
    return "https://" + trimmed;
}

// action handlers
function handleSaveInput() {
    const rawUrl = inputEl.value;
    const name = nameEl.value.trim();

    const normalizedUrl = normalizeUrl(rawUrl);
    if (!normalizedUrl) {
        alert("Please enter a valid URL");
        return;
    }

    leads.push({
        url: normalizedUrl,
        name,
        createdAt: new Date().toISOString()
    });
    inputEl.value = ""
    nameEl.value = ""

    renderLeads();
    saveLeads();
}

function handleSaveTab() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const activeTab = tabs && tabs[0];
        if (!activeTab || !activeTab.url) {
            return;
        }

        leads.push({
            url: activeTab.url,
            name: activeTab.title || activeTab.url,
            createdAt: new Date().toISOString()
        });
        renderLeads();
        saveLeads();
    });
}

function handleClearAll() {
    const confirmed = confirm("Are you sure about clearing all leads?");
    if (!confirmed) return;

    leads = [];
    renderLeads();
    chrome.storage.local.remove(STORAGE_KEY, () => { });
}

function handleExportCsv() {
    if (!leads.length) {
        alert("No leads to export!");
        return;
    }

    const header = ["Name", "URL", "CreatedAt"];
    const rows = leads.map((lead) => [
        lead.name ? lead.name.replace(/"/g, '""') : "",
        lead.url.replace(/"/g, '""'),
        lead.createdAt || ""
    ]);

    const csvLines = [
        header.join(","),
        ...rows.map((r) => r.map((v) => `"${v}"`).join(","))
    ];

    const blob = new Blob([csvLines.join("\n")], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const timestamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    a.download = `leads-${timestamp}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function handleListClick(event) {
    const target = event.target;
    if (!target.classList.contains("delete-item")) return;

    const indexStr = target.getAttribute("data-index");
    const index = Number(indexStr);

    if (Number.isNaN(index) || index < 0 || index >= leads.length) {
        return;
    }

    leads.splice(index, 1);
    renderLeads();
    saveLeads();
}

// event listeners
saveBtn.addEventListener("click", handleSaveInput);
tabBtn.addEventListener("click", handleSaveTab);
deleteBtn.addEventListener("click", handleClearAll);
exportBtn.addEventListener("click", handleExportCsv);
ulEl.addEventListener("click", handleListClick);
inputEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        handleSaveInput();
    }
});

// Init
loadLeads();