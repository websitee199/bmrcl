document.addEventListener("DOMContentLoaded", () => {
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
  const fareDropdown = document.getElementById("fare-dropdown");
  const topup150Btn = document.getElementById("topup-150-btn");
  const tapDonePopup = document.getElementById("tap-done-popup");
  const popupCloseBtn = document.getElementById("popup-close-btn");
  const popupMetaInfo = document.getElementById("popup-meta-info");
  const popupLowBalAlert = document.getElementById("popup-low-bal-alert");
  const lowBalanceBanner = document.getElementById("low-balance-banner");
  const lowBalMsg = document.getElementById("low-bal-msg");
  const tabVajra = document.getElementById("tab-vajra");
  const tabOrdinary = document.getElementById("tab-ordinary");

  let scriptUrl = localStorage.getItem("bmrcl_corp_url") || "";
  let localBalance = Number(localStorage.getItem("bmrcl_corp_bal") || 90);
  let currentMode = "Ordinary";
  let lockInterval = null;

  const EIGHT_HOURS_MS = 8 * 60 * 60 * 1000;
  const LOW_BALANCE_LIMIT = 100;

  const modeFares = {
    "Vajra Bus": new Array(25, 30, 40, 60),
    "Ordinary": new Array(14, 20, 25, 30)
  };

  tabVajra.addEventListener("click", () => setMode("Vajra Bus"));
  tabOrdinary.addEventListener("click", () => setMode("Ordinary"));
  popupCloseBtn.addEventListener("click", () => tapDonePopup.classList.add("hidden"));
  toggleUrlBtn.addEventListener("click", toggleConfigVisibility);
  urlInput.addEventListener("input", handleUrlPaste);
  topup150Btn.addEventListener("click", () => executeTransaction(150, "Top-up"));

  fareDropdown.addEventListener("change", () => {
    const val = Number(fareDropdown.value);
    if (val > 0) {
      fareDropdown.value = "";
      executeTransaction(val, "Deduct");
    }
  });

  renderFareButtons();
  updateBalanceDisplay(localBalance);
  checkExistingEightHourLock();

  if (scriptUrl) {
    urlInput.value = scriptUrl;
    configBox.classList.add("hidden");
    toggleUrlBtn.innerText = "Show Link";
    syncFromCloud();
  }

  function updateBalanceDisplay(amount) {
    localBalance = Number(amount);
    localStorage.setItem("bmrcl_corp_bal", localBalance);
    balEl.innerText = "₹" + localBalance.toFixed(2);

    if (localBalance < LOW_BALANCE_LIMIT) {
      balEl.classList.add("low");
      lowBalanceBanner.classList.remove("hidden");
      lowBalMsg.innerText = `Your card balance is ₹${localBalance.toFixed(2)} (below ₹${LOW_BALANCE_LIMIT}). Tap Add ₹150 Top-Up below.`;
    } else {
      balEl.classList.remove("low");
      lowBalanceBanner.classList.add("hidden");
    }
  }

  function triggerTapDoneState(amount, mode, updatedBal) {
    const now = Date.now();
    const expiresAt = now + EIGHT_HOURS_MS;
    const timeStr = new Date(now).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    const tapRecord = {
      expiresAt: expiresAt,
      amount: amount,
      mode: mode,
      timeStr: timeStr
    };
    localStorage.setItem("bmrcl_tap_done_record", JSON.stringify(tapRecord));

    showTapDonePopup(tapRecord, updatedBal);
    applyEightHourLock(expiresAt);
  }

  function showTapDonePopup(record, currentBal) {
    popupMetaInfo.innerText = `Tap Done: ₹${record.amount} (${record.mode}) • ${record.timeStr}`;
    if (currentBal < LOW_BALANCE_LIMIT) {
      popupLowBalAlert.innerText = `Low Balance Reminder: Balance is ₹${currentBal.toFixed(2)} (below ₹${LOW_BALANCE_LIMIT}). Please recharge!`;
      popupLowBalAlert.classList.remove("hidden");
    } else {
      popupLowBalAlert.classList.add("hidden");
    }
    tapDonePopup.classList.remove("hidden");
  }

  function isLocked() {
    const raw = localStorage.getItem("bmrcl_tap_done_record");
    if (!raw) return false;
    try {
      const record = JSON.parse(raw);
      return Date.now() < record.expiresAt;
    } catch (e) {
      return false;
    }
  }

  function checkExistingEightHourLock() {
    const raw = localStorage.getItem("bmrcl_tap_done_record");
    if (!raw) {
      clearLockState();
      return;
    }

    try {
      const record = JSON.parse(raw);
      if (Date.now() < record.expiresAt) {
        showTapDonePopup(record, localBalance);
        applyEightHourLock(record.expiresAt);
      } else {
        localStorage.removeItem("bmrcl_tap_done_record");
        clearLockState();
      }
    } catch (e) {
      localStorage.removeItem("bmrcl_tap_done_record");
      clearLockState();
    }
  }

  function applyEightHourLock(unlockTime) {
    setFareControlsDisabled(true);
    lockBadge.style.display = "inline-block";
    setStatus("Tap Done! Fare buttons auto-disabled for 8 hours.", "locked");

    if (lockInterval) clearInterval(lockInterval);

    const updateCountdown = () => {
      const remaining = unlockTime - Date.now();
      if (remaining <= 0) {
        clearInterval(lockInterval);
        localStorage.removeItem("bmrcl_tap_done_record");
        clearLockState();
        return;
      }
      const hrs = Math.floor(remaining / 3600000);
      const mins = Math.floor((remaining % 3600000) / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      lockBadge.innerText = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    updateCountdown();
    lockInterval = setInterval(updateCountdown, 1000);
  }

  function clearLockState() {
    setFareControlsDisabled(false);
    lockBadge.style.display = "none";
    setStatus("Ready. Tap any fare to deduct & auto-sync.", "normal");
  }

  function setFareControlsDisabled(disabled) {
    document.querySelectorAll(".fare-btn").forEach(btn => btn.disabled = disabled);
    fareDropdown.disabled = disabled;
  }

  function setMode(mode) {
    currentMode = mode;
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
    if (isLocked()) {
      setFareControlsDisabled(true);
    }
  }

  function renderFareButtons() {
    const fares = modeFares[currentMode];
    fareGrid.innerHTML = "";
    fares.forEach(amt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fare-btn";
      btn.innerText = `- ₹${amt}`;
      btn.addEventListener("click", () => executeTransaction(amt, "Deduct"));
      fareGrid.appendChild(btn);
    });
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
        updateBalanceDisplay(data.balance);
        syncDot.classList.add("connected");
        syncStatus.innerText = "Connected";
        if (!isLocked()) {
          setStatus("Synced with Google Sheet ledger.", "success");
        }
      })
      .catch(() => {
        updateBalanceDisplay(localBalance);
        syncDot.classList.remove("connected");
        syncStatus.innerText = "Offline";
        setStatus("Could not reach Google Sheet. Check link.", "error");
      });
  }

  function executeTransaction(amount, type) {
    if (type === "Deduct" && isLocked()) return;

    const pastedVal = urlInput.value.trim();
    if (pastedVal && pastedVal !== scriptUrl) {
      scriptUrl = pastedVal;
      localStorage.setItem("bmrcl_corp_url", scriptUrl);
    }

    const predictedBalance = type === "Deduct" ? localBalance - amount : localBalance + amount;

    if (type === "Deduct") {
      triggerTapDoneState(amount, currentMode, predictedBalance);
    }

    if (!scriptUrl) {
      updateBalanceDisplay(predictedBalance);
      lastSyncEl.innerText = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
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
        updateBalanceDisplay(data.newBalance);
        syncDot.classList.add("connected");
        syncStatus.innerText = "Synced";
        lastSyncEl.innerText = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
        if (type === "Top-up") {
