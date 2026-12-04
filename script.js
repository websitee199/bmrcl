:root {
  --primary: #1a237e;
  --primary-light: #283593;
  --accent: #00897b;
  --vajra-blue: #0277bd;
  --ordinary-amber: #ef6c00;
  --bg-page: #f4f6f9;
  --surface: #ffffff;
  --text-dark: #1e293b;
  --text-muted: #64748b;
  --border: #e2e8f0;
}

* {
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
}

body {
  background-color: var(--bg-page);
  color: var(--text-dark);
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* Corporate Top Navigation Bar */
.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 14px 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  position: sticky;
  top: 0;
  z-index: 10;
}

.nav-container {
  max-width: 460px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 6px rgba(26, 35, 126, 0.25);
}

.brand-text h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.4px;
  color: var(--primary);
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 6px;
}

.beta-tag {
  background: #e8eaf6;
  color: var(--primary);
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 700;
}

.brand-text p {
  margin: 2px 0 0;
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 500;
}

.cloud-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f8fafc;
  border: 1px solid var(--border);
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #cbd5e1;
}

.status-dot.connected {
  background: #10b981;
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.5);
}

/* Main Content Area */
.main-wrap {
  flex: 1;
  width: 100%;
  max-width: 460px;
  margin: 20px auto;
  padding: 0 16px;
}

/* Corporate Smart Card */
.transit-card {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1a237e 100%);
  color: white;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 12px 24px -6px rgba(15, 23, 42, 0.25);
  margin-bottom: 18px;
  position: relative;
  overflow: hidden;
}

.transit-card::after {
  content: "";
  position: absolute;
  top: -40px;
  right: -40px;
  width: 140px;
  height: 140px;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
  border-radius: 50%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.card-subtitle {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: #94a3b8;
  font-weight: 600;
}

.card-chip {
  width: 32px;
  height: 22px;
  background: linear-gradient(135deg, #fbbf24, #d97706);
  border-radius: 4px;
  opacity: 0.9;
}

.balance-title {
  font-size: 12px;
  color: #cbd5e1;
  margin: 0;
}

.balance-value {
  font-size: 40px;
  font-weight: 700;
  margin: 4px 0 14px;
  letter-spacing: -0.5px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: #94a3b8;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 10px;
}

/* Status Alert Bar */
.alert-bar {
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 4px solid var(--primary);
  border-radius: 8px;
  padding: 11px 14px;
  font-size: 13px;
  color: var(--text-dark);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
}

.alert-bar.locked {
  background: #fffbeb;
  border-left-color: #f59e0b;
  color: #92400e;
}

.alert-bar.success {
  background: #ecfdf5;
  border-left-color: #10b981;
  color: #065f46;
}

.alert-bar.error {
  background: #fef2f2;
  border-left-color: #ef4444;
  color: #991b1b;
}

/* Corporate Card Section */
.section-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 18px;
  margin-bottom: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  color: var(--text-muted);
  margin: 0;
}

/* Left Vajra / Right Ordinary Toggle Switch */
.mode-switch-wrapper {
  background: #f1f5f9;
  border-radius: 12px;
  padding: 4px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  position: relative;
  border: 1px solid var(--border);
  margin-bottom: 16px;
}

.mode-option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 8px;
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-muted);
  transition: all 0.2s ease;
  z-index: 1;
  user-select: none;
}

.mode-option.active-vajra {
  background: var(--surface);
  color: var(--vajra-blue);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.mode-option.active-ordinary {
  background: var(--surface);
  color: var(--ordinary-amber);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.bus-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

/* Fare Buttons Grid */
.fare-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.fare-btn {
  background: #f8fafc;
  border: 1px solid var(--border);
  color: var(--text-dark);
  padding: 12px 4px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s;
}

.fare-btn:hover:not(:disabled) {
  border-color: var(--primary);
  background: #eef2ff;
  color: var(--primary);
}

.fare-btn:active:not(:disabled) {
  transform: scale(0.96);
}

.fare-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  background: #f1f5f9;
}

/* Dropdown Selector */
select {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dark);
  background-color: #f8fafc;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;
}

select:focus {
  border-color: var(--primary);
  background-color: #ffffff;
}

select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Single ₹150 Top-up Button */
.topup-single-btn {
  width: 100%;
  background: linear-gradient(135deg, #059669, #10b981);
  color: white;
  border: none;
  padding: 13px 16px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 10px rgba(16, 185, 129, 0.25);
  transition: transform 0.1s, opacity 0.2s;
}

.topup-single-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.topup-single-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Collapsible Sheet Link Toggle */
.config-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toggle-link-btn {
  background: #f1f5f9;
  border: 1px solid var(--border);
  color: var(--text-dark);
  font-size: 11px;
  font-weight: 600;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.config-content {
  margin-top: 12px;
  transition: all 0.2s ease;
}

.config-content.hidden {
  display: none;
}

.config-content input {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  background: #f8fafc;
}

.config-content input:focus {
  border-color: var(--primary);
  background: #ffffff;
}

/* Lock Countdown Badge */
.lock-timer {
  font-family: monospace;
  font-weight: 700;
  background: #fef3c7;
  color: #b45309;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 12px;
}

/* 8-Hour Today-Tapped Popup Modal */
.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  z-index: 100;
  animation: fadeIn 0.2s ease;
}

.popup-overlay.hidden {
  display: none;
}

.popup-card {
  background: var(--surface);
  width: 100%;
  max-width: 340px;
  border-radius: 16px;
  padding: 22px 20px;
  text-align: center;
  box-shadow: 0 20px 35px -10px rgba(15, 23, 42, 0.35);
  border: 1px solid var(--border);
}

.popup-icon {
  width: 46px;
  height: 46px;
  margin: 0 auto 12px;
  background: #e0f2fe;
  color: var(--vajra-blue);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup-card h3 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-dark);
}

.popup-card p {
  margin: 0 0 14px;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.45;
}

.popup-meta {
  background: #f8fafc;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 16px;
}

.popup-close-btn {
  width: 100%;
  background: var(--primary);
  color: white;
  border: none;
  padding: 11px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Corporate Footer */
footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
  text-align: center;
  padding: 16px;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: auto;
}

footer strong {
  color: var(--text-dark);
}
