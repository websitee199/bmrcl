const balEl = document.getElementById("bal");
const msgEl = document.getElementById("msg");
const statusBar = document.getElementById("status-bar");
const lockBadge = document.getElementById("lock-badge");
const syncDot = document.getElementById("sync-dot");
const syncStatus = document.getElementById("sync-status");
const footerModeEl = document.getElementById("footer-mode");
const lastSyncEl = document.getElementById("last-sync-time");
const urlInput = document.getElementById("web-url");
const configBox = document.getElementById("config-box");
const toggleUrlBtn = document.getElementById("toggle-url-btn");
const fareGrid = document.getElementById("fare-buttons-grid");
const todayPopup = document.getElementById("today-tapped-popup");
const popupMetaInfo = document.getElementById("popup-meta-info");

let scriptUrl = localStorage.getItem("bmrcl_corp_url") || "";
let localBalance = Number(localStorage.getItem("bmrcl_corp_bal") || 90);
let currentMode = "Ordinary";
let lockInterval = null;

const LOCK_DURATION_MS = 10 * 60 * 1000;      // 10 minutes button lock
const POPUP_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours "Today You Tapped" popup

const modeFares = {
  "Vajra Bus":,
  "Ordinary": [14, 20, 25, 30]
};

window.onload = () => {
  renderFareButtons();
  checkExistingLock();
  checkTodayTappedPopup();

  if (scriptUrl) {
    urlInput.value = scriptUrl;
    configBox.classList.add("hidden");
    toggleUrlBtn.innerText = "Show Link";
    syncFromCloud();
  } else {
    balEl.innerText = "₹" + localBalance.toFixed(2);
  }
};

/* 8-Hour "Today You Tapped" Popup Logic */
function saveTapNotification(amount, mode) {
  const now = Date.now();
  const timeStr = new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const tapRecord = {
    expiresAt: now + POPUP_DURATION_MS,
    amount: amount,
    mode: mode,
    timeStr: timeStr
  };
  localStorage.setItem("bmrcl_today_tap_record", JSON.stringify(tapRecord));
}

function checkTodayTappedPopup() {
  const raw = localStorage.getItem("bmrcl_today_tap_record");
  if (!raw) return;

  try {
    const record = JSON.parse(raw);
    if (Date.now() < record.expiresAt) {
      popupMetaInfo.innerText = `Last Tap: ₹${record.amount} (${record.mode}) • ${record.timeStr}`;
      todayPopup.classList.remove("hidden");
    } else {
      localStorage.removeItem("bmrcl_today_tap_record");
    }
  } catch (e) {
    localStorage.removeItem("bmrcl_today_tap_record");
  }
}

function dismissPopup() {
  todayPopup.classList.add("hidden");
}

function setMode(mode) {
  currentMode = mode;
  const tabVajra = document.getElementById("tab-vajra");
  const tabOrdinary = document.getElementById("tab-ordinary");

  if (mode === "Vajra Bus") {
    tabVajra.className = "mode-option active-vajra";
    tabOrdinary.className = "mode-option";
    footerModeEl.innerText = "VAJRA AC BUS";
  } else {
    tabOrdinary.className = "mode-option active-ordinary";
    tabVajra.className = "mode-option";
    footerModeEl.innerText = "ORDINARY BUS";
  }

  renderFareButtons();
  checkExistingLock();
}

function renderFareButtons() {
  const fares = modeFares[currentMode];
  fareGrid.innerHTML = fares.map(amt =>
    `<button class="fare-btn" onclick="executeTransaction(${amt}, 'Deduct')">- ₹${amt}</button>`
  ).join("");
}

function toggleConfigVisibility() {
  const isHidden = configBox.classList.toggle("hidden");
  toggleUrlBtn.innerText = isHidden ? "Show Link" : "Hide Link";
}

function handleUrlPaste() {
  const val = urlInput.value.trim();
  if (val.startsWith("https://google.com")) {
    scriptUrl = val;
    localStorage.setItem("bmrcl_corp_url", scriptUrl);
    setTimeout(() => {
      configBox.classList.add("hidden");
      toggleUrlBtn.innerText = "Show Link";
    }, 400);
    syncFromCloud();
  }
}

function syncFromCloud() {
  if (!scriptUrl) return;
  syncStatus.innerText = "Syncing...";

  fetch(scriptUrl)
    .then(res => res.json())
    .then(data => {
      localBalance = Number(data.balance);
      localStorage.setItem("bmrcl_corp_bal", localBalance);
      balEl.innerText = "₹" + localBalance.toFixed(2);
      syncDot.classList.add("connected");
      syncStatus.innerText = "Connected";
      if (!isLocked()) {
        setStatus("Synced with Google Sheet ledger.", "success");
      }
    })
    .catch(() => {
      balEl.innerText = "₹" + localBalance.toFixed(2);
      syncDot.classList.remove("connected");
      syncStatus.innerText = "Offline";
      setStatus("Could not reach Google Sheet. Check link.", "error");
    });
}

function handleDropdownSelect() {
  const dropdown = document.getElementById("fare-dropdown");
  const val = Number(dropdown.value);
  if (val > 0) {
    dropdown.value = "";
    executeTransaction(val, "Deduct");
  }
}

function executeTransaction(amount, type) {
  if (type === "Deduct" && isLocked()) return;

  const pastedVal = urlInput.value.trim();
  if (pastedVal && pastedVal !== scriptUrl) {
    scriptUrl = pastedVal;
    localStorage.setItem("bmrcl_corp_url", scriptUrl);
  }

  if (type === "Deduct") {
    startTenMinuteLock();
    saveTapNotification(amount, currentMode);
  }

  if (!scriptUrl) {
    localBalance = type === "Deduct" ? localBalance - amount : localBalance + amount;
    localStorage.setItem("bmrcl_corp_bal", localBalance);
    balEl.innerText = "₹" + localBalance.toFixed(2);
    lastSyncEl.innerText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (type === "Top-up") {
      setStatus(`Added ₹${amount} locally. Paste Sheet link to sync.`, "success");
    }
    return;
  }

  syncStatus.innerText = "Syncing...";
  if (type === "Top-up") {
    setStatus(`Processing ₹${amount} Top-up & sending email...`, "normal");
  }

  fetch(scriptUrl, {
    method: "POST",
    body: JSON.stringify({
      amount: amount,
      type: type === "Deduct" ? `Deduct (${currentMode})` : "Top-up"
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      localBalance = Number(data.newBalance);
      localStorage.setItem("bmrcl_corp_bal", localBalance);
      balEl.innerText = "₹" + localBalance.toFixed(2);
      syncDot.classList.add("connected");
      syncStatus.innerText = "Synced";
      lastSyncEl.innerText = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (type === "Top-up") {
        setStatus(`₹${amount} Top-up complete! Sheet updated & email sent.`, "success");
      }
    }
  })
  .catch(() => {
    syncDot.classList.remove("connected");
    syncStatus.innerText = "Error";
    setStatus("Network error while updating Google Sheet.", "error");
  });
}

/* 10-Minute Lockout Logic for Fare Buttons */
function startTenMinuteLock() {
  const unlockTime = Date.now() + LOCK_DURATION_MS;
  localStorage.setItem("bmrcl_lock_until", unlockTime);
  applyLockState(unlockTime);
}

function isLocked() {
  const unlockTime = Number(localStorage.getItem("bmrcl_lock_until") || 0);
  return Date.now() < unlockTime;
}

function checkExistingLock() {
  const unlockTime = Number(localStorage.getItem("bmrcl_lock_until") || 0);
  if (Date.now() < unlockTime) {
    applyLockState(unlockTime);
  } else {
    clearLockState();
  }
}

function applyLockState(unlockTime) {
  setFareControlsDisabled(true);
  lockBadge.style.display = "inline-block";
  setStatus("Fare deducted & synced. Buttons locked for 10 mins.", "locked");

  if (lockInterval) clearInterval(lockInterval);

  const updateCountdown = () => {
    const remaining = unlockTime - Date.now();
    if (remaining <= 0) {
      clearInterval(lockInterval);
      clearLockState();
      return;
    }
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    lockBadge.innerText = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  updateCountdown();
  lockInterval = setInterval(updateCountdown, 1000);
}

function clearLockState() {
  localStorage.removeItem("bmrcl_lock_until");
  setFareControlsDisabled(false);
  lockBadge.style.display = "none";
  setStatus("Ready. Tap any fare to deduct & auto-sync.", "normal");
}

function setFareControlsDisabled(disabled) {
  document.querySelectorAll(".fare-btn").forEach(btn => btn.disabled = disabled);
  document.getElementById("fare-dropdown").disabled = disabled;
}

function setStatus(text, type) {
  msgEl.innerText = text;
  statusBar.className = "alert-bar";
  if (type === "locked") statusBar.classList.add("locked");
  if (type === "success") statusBar.classList.add("success");
  if (type === "error") statusBar.classList.add("error");
}
