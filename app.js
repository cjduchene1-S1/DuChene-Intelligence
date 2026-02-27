// =====================
// DUCHENE INTELLIGENCE
// App Logic
// =====================

const ADMIN_PASSWORD = 'Braves15!';
let currentUserType = 'rep';
let maintenanceTimer = null;

// ===================== MAINTENANCE CHECK =====================
function checkMaintenance() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const inWindow = (h === 1 && m < 30);
  const overlay = document.getElementById('maintenanceOverlay');
  if (inWindow) {
    overlay.style.display = 'flex';
  } else {
    overlay.style.display = 'none';
  }
}

function triggerMaintenance() {
  const overlay = document.getElementById('maintenanceOverlay');
  overlay.style.display = 'flex';
  setTimeout(() => { overlay.style.display = 'none'; }, 8000);
}

setInterval(checkMaintenance, 60000);
checkMaintenance();

// ===================== LOGIN =====================
function setLoginType(type) {
  currentUserType = type;
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', ['rep', 'hospital', 'admin'][i] === type);
  });
  const emailInput = document.getElementById('loginEmail');
  const passInput = document.getElementById('loginPass');
  if (type === 'rep') {
    emailInput.placeholder = 'Rep Email Address';
    passInput.placeholder = 'Password';
  } else if (type === 'hospital') {
    emailInput.placeholder = 'Facility Email Address';
    passInput.placeholder = 'Password';
  } else {
    emailInput.placeholder = 'Admin Email';
    passInput.placeholder = 'Admin Password';
  }
  document.getElementById('loginError').textContent = '';
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');

  if (!email) { err.textContent = 'Please enter your email.'; return; }
  if (!pass) { err.textContent = 'Please enter your password.'; return; }

  if (currentUserType === 'admin') {
    if (pass === ADMIN_PASSWORD) {
      showScreen('adminPanel');
    } else {
      err.textContent = 'Incorrect admin password.';
      shakeForm();
    }
    return;
  }

  if (currentUserType === 'rep') {
    showScreen('repDashboard');
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    document.getElementById('repName').textContent = name || 'Alex Johnson';
    return;
  }

  if (currentUserType === 'hospital') {
    showScreen('hospitalDashboard');
    return;
  }
}

function showDemo() {
  if (currentUserType === 'hospital') {
    showScreen('hospitalDashboard');
  } else if (currentUserType === 'admin') {
    document.getElementById('loginError').textContent = 'Admin requires password.';
  } else {
    showScreen('repDashboard');
  }
}

function logout() {
  showScreen('loginScreen');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPass').value = '';
  document.getElementById('loginError').textContent = '';
}

function shakeForm() {
  const form = document.querySelector('.login-form');
  form.style.transform = 'translateX(-8px)';
  setTimeout(() => { form.style.transform = 'translateX(8px)'; }, 80);
  setTimeout(() => { form.style.transform = 'translateX(-4px)'; }, 160);
  setTimeout(() => { form.style.transform = 'translateX(0)'; }, 240);
}

// ===================== SCREENS =====================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }
}

// ===================== REP NAV =====================
function showRepSection(name) {
  document.querySelectorAll('#repDashboard .section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('#repDashboard .nav-tab').forEach(t => t.classList.remove('active'));
  const sec = document.getElementById('sec-' + name);
  if (sec) sec.classList.add('active');
  const tabs = document.querySelectorAll('#repDashboard .nav-tab');
  const names = ['overview', 'credentials', 'hospitals', 'cases', 'agent'];
  const idx = names.indexOf(name);
  if (tabs[idx]) tabs[idx].classList.add('active');
}

// ===================== HOSPITAL NAV =====================
function showHospSection(name) {
  document.querySelectorAll('#hospitalDashboard .section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('#hospitalDashboard .nav-tab').forEach(t => t.classList.remove('active'));
  const sec = document.getElementById('sec-' + name);
  if (sec) sec.classList.add('active');
  const tabs = document.querySelectorAll('#hospitalDashboard .nav-tab');
  const names = ['hoverview', 'hvendors', 'hrequirements', 'hreports'];
  const idx = names.indexOf(name);
  if (tabs[idx]) tabs[idx].classList.add('active');
}

// ===================== PANELS =====================
function showPanel(id) {
  document.getElementById(id).classList.add('open');
  document.getElementById('panelOverlay').classList.add('open');
}
function hidePanel(id) {
  document.getElementById(id).classList.remove('open');
  document.getElementById('panelOverlay').classList.remove('open');
}
function hideAllPanels() {
  document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('open'));
  document.getElementById('panelOverlay').classList.remove('open');
}

// ===================== UPLOAD MODAL =====================
function showUpload() {
  document.getElementById('uploadModal').style.display = 'flex';
}
function hideUpload() {
  document.getElementById('uploadModal').style.display = 'none';
}
function simulateUpload() {
  const names = ['vaccination_record.pdf', 'tb_test_results.pdf', 'background_check.pdf', 'drug_screen.pdf', 'hipaa_certificate.pdf'];
  document.getElementById('uploadFileName').textContent = names[Math.floor(Math.random() * names.length)];
}
function submitCredential() {
  const type = document.getElementById('credType').value;
  if (type === 'Select Credential Type') {
    alert('Please select a credential type.');
    return;
  }
  hideUpload();
  showToast('✓ ' + type + ' submitted to all connected hospitals. Agent is processing.');
  addActivity('success', type + ' uploaded & submitted', 'Submitted to all hospitals · Just now');
}

// ===================== CREDENTIALS =====================
function processNameChange() {
  const name = document.getElementById('newNameInput').value.trim();
  if (!name) { showToast('Please enter your new legal name.'); return; }
  showToast('✓ Name change request submitted. Processing within 24 hours — no waiting 6 years here!');
  document.getElementById('newNameInput').value = '';
}

// ===================== HOSPITALS =====================
function addHospital() {
  showToast('Connecting to hospital directory...');
}
function joinHospital() {
  const name = document.getElementById('hospitalName').value.trim();
  const city = document.getElementById('hospitalCity').value.trim();
  if (!name) { showToast('Please enter a hospital name.'); return; }
  showToast('✓ ' + name + ' added! Agent is cross-referencing your credentials against their requirements now.');
  document.getElementById('hospitalName').value = '';
  document.getElementById('hospitalCity').value = '';
  addActivity('info', name + ' added to your hospitals', 'Agent reviewing requirements · Just now');
}

// ===================== CASES =====================
function addCase() {
  showToast('Case scheduling module — enter case details below.');
}

// ===================== CHAT =====================
const agentResponses = {
  'tb': 'Your TB test expires in 21 days. Once you upload your renewal, I\'ll auto-submit it to all 7 of your hospitals within minutes.',
  'hipaa': 'Your HIPAA training expires soon. University Health requires it before your Friday case. I\'ll alert you when you upload the renewal certificate.',
  'hospital': 'You\'re currently credentialed at 7 hospitals. Would you like to add a new facility? I\'ll automatically check your credentials against their requirements.',
  'case': 'You have 3 upcoming cases this week. 2 are fully cleared. Your Friday case at University Health needs HIPAA renewal before entry.',
  'stryker': 'I can help manage all your Stryker credentials across every hospital in your territory. Upload once — I handle the rest.',
  'cost': 'Based on your territory, you only need credentialing at 7 hospitals. I\'ve already eliminated 2 redundant platform subscriptions for you, saving ~$1,234.',
  'name': 'Name changes are processed instantly with proper documentation here — no waiting for vaccinations to cycle, no 6-year delays.',
  'status': 'All your core credentials are current. TB test and HIPAA training need renewal in the next 21 days. I\'ll remind you automatically.',
  'background': 'Your background check is current and accepted by all 7 hospitals. Next renewal is December 2025 — I\'ll start the process automatically 30 days before.',
  'vaccine': 'Your flu and COVID vaccinations are current and accepted by all connected hospitals. No action needed.',
  'help': 'I can help with: credential status, expiring documents, hospital access, case scheduling, name changes, and cost optimization. What do you need?',
};

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  const feed = document.getElementById('chatFeed');
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user-msg';
  userDiv.textContent = msg;
  feed.appendChild(userDiv);
  input.value = '';
  feed.scrollTop = feed.scrollHeight;

  setTimeout(() => {
    const lower = msg.toLowerCase();
    let reply = 'I\'m monitoring all your credentials 24/7. Is there something specific you\'d like me to check or action?';
    for (const [key, val] of Object.entries(agentResponses)) {
      if (lower.includes(key)) { reply = val; break; }
    }
    const agentDiv = document.createElement('div');
    agentDiv.className = 'chat-msg agent-msg';
    agentDiv.textContent = reply;
    feed.appendChild(agentDiv);
    feed.scrollTop = feed.scrollHeight;
  }, 700);
}

// ===================== HOSPITAL ACTIONS =====================
function verifyRep() {
  const id = document.getElementById('repVerifyId').value.trim();
  const result = document.getElementById('verifyResult');
  if (!id) { showToast('Please enter a rep ID or badge number.'); return; }

  result.style.display = 'block';
  result.className = 'verify-result ok';
  result.innerHTML = `
    <strong>✓ ENTRY APPROVED</strong><br>
    Rep: ${id.toUpperCase()}<br>
    All credentials verified and current.<br>
    Background Check: ✓ &nbsp; Vaccinations: ✓ &nbsp; HIPAA: ✓<br>
    <small style="color:#7ec8a0">Last verified: Just now</small>
  `;
  document.getElementById('repVerifyId').value = '';
}

function showVendorDetail(name) {
  showToast('Loading credential file for ' + name + '...');
}

function addRequirement() {
  showToast('Requirement builder opening...');
}

function saveRequirement() {
  showToast('✓ New requirement saved and all 142 vendors notified automatically.');
}

function downloadReport(name) {
  showToast('📊 Generating ' + name + '... Download will begin shortly.');
}

// ===================== ADMIN =====================
function adminAlert(msg) {
  showToast(msg);
}

function addConsoleLog() {
  const feed = document.getElementById('adminConsole');
  const now = new Date();
  const time = now.toTimeString().slice(0, 8);
  const logs = [
    '✓ Credential sync completed — 0 errors',
    '✓ Auto-renewed 1 expiring document',
    '⚠ Monitoring Reptrax approval queue',
    '✓ 2 new hospital requirements synced',
    '✓ System health check passed',
  ];
  const line = document.createElement('div');
  line.className = 'log-line';
  line.textContent = `[${time}] ${logs[Math.floor(Math.random() * logs.length)]}`;
  feed.appendChild(line);
  feed.scrollTop = feed.scrollHeight;
}

// ===================== ACTIVITY FEED =====================
function addActivity(type, title, subtitle) {
  const feed = document.getElementById('repActivityFeed');
  if (!feed) return;
  const item = document.createElement('div');
  item.className = 'activity-item ' + type;
  const icons = { success: '✓', warning: '⚠', info: 'ℹ' };
  item.innerHTML = `
    <span class="act-icon">${icons[type] || 'ℹ'}</span>
    <div class="act-content">
      <strong>${title}</strong>
      <span>${subtitle}</span>
    </div>
  `;
  feed.insertBefore(item, feed.firstChild);
}

// ===================== TOAST =====================
function showToast(msg) {
  const existing = document.getElementById('toastEl');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'toastEl';
  toast.style.cssText = `
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    background: #132d50; border: 1px solid rgba(240,165,0,0.3);
    color: white; padding: 12px 20px; border-radius: 12px;
    font-size: 13px; z-index: 9998; max-width: 320px;
    text-align: center; line-height: 1.4;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    animation: fadeIn 0.2s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3500);
}

// Add CSS for toast animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
`;
document.head.appendChild(style);

// ===================== KEYBOARD ENTER =====================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('loginPass').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('loginEmail').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
  });
});
