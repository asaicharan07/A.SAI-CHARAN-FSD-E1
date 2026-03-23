/* ── QuizForge Auth Nav — injected on all pages ── */
(function() {
  const raw = localStorage.getItem('qf_user');
  if (!raw) return; // not logged in — keep original nav

  const user = JSON.parse(raw);

  /* Find the nav's CTA area (last div inside nav) */
  const nav = document.querySelector('nav');
  if (!nav) return;

  /* Inject CSS once */
  if (!document.getElementById('qf-nav-style')) {
    const s = document.createElement('style');
    s.id = 'qf-nav-style';
    s.textContent = `
      .qf-profile-wrap { position: relative; display: flex; align-items: center; gap: 12px; }
      .qf-notif-btn {
        width: 40px; height: 40px; border-radius: 50%;
        background: #F5F3FF; border: 1.5px solid rgba(124,58,237,0.15);
        display: flex; align-items: center; justify-content: center;
        font-size: 18px; cursor: pointer; position: relative;
        transition: background 0.2s;
      }
      .qf-notif-btn:hover { background: #EDE9FE; }
      .qf-notif-dot {
        position: absolute; top: 6px; right: 6px;
        width: 8px; height: 8px; border-radius: 50%;
        background: #EF4444; border: 2px solid white;
      }
      .qf-avatar-btn {
        width: 40px; height: 40px; border-radius: 50%;
        background: linear-gradient(135deg, #7C3AED, #2563EB);
        border: 2.5px solid rgba(124,58,237,0.3);
        color: white; font-weight: 900; font-size: 14px;
        font-family: 'Nunito', sans-serif;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all 0.2s;
        box-shadow: 0 2px 10px rgba(124,58,237,0.25);
      }
      .qf-avatar-btn:hover { transform: scale(1.07); box-shadow: 0 4px 16px rgba(124,58,237,0.4); }
      .qf-profile-name {
        font-size: 14px; font-weight: 700; color: #1E1B4B;
        font-family: 'Plus Jakarta Sans', sans-serif;
        max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }

      /* DROPDOWN */
      .qf-dropdown {
        position: absolute; top: calc(100% + 12px); right: 0;
        background: white; border-radius: 20px;
        box-shadow: 0 16px 56px rgba(124,58,237,0.18), 0 2px 16px rgba(0,0,0,0.08);
        border: 1.5px solid rgba(124,58,237,0.1);
        min-width: 260px; z-index: 9999;
        opacity: 0; transform: translateY(-8px) scale(0.97);
        pointer-events: none;
        transition: all 0.2s cubic-bezier(0.16,1,0.3,1);
      }
      .qf-dropdown.open {
        opacity: 1; transform: translateY(0) scale(1);
        pointer-events: all;
      }
      .qf-dd-header {
        padding: 20px 20px 16px;
        background: linear-gradient(135deg, #F5F3FF, #EFF6FF);
        border-radius: 18px 18px 0 0;
        border-bottom: 1px solid rgba(124,58,237,0.1);
        display: flex; align-items: center; gap: 12px;
      }
      .qf-dd-avatar {
        width: 48px; height: 48px; border-radius: 50%;
        background: linear-gradient(135deg, #7C3AED, #2563EB);
        color: white; font-weight: 900; font-size: 18px;
        font-family: 'Nunito', sans-serif;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; box-shadow: 0 3px 12px rgba(124,58,237,0.3);
      }
      .qf-dd-user-name {
        font-weight: 800; font-size: 15px; color: #1E1B4B;
        font-family: 'Nunito', sans-serif; line-height: 1.2;
      }
      .qf-dd-user-email {
        font-size: 12px; color: #6B7280; margin-top: 2px;
        max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .qf-dd-badge {
        display: inline-flex; align-items: center; gap: 4px;
        background: linear-gradient(135deg, #D1FAE5, #A7F3D0);
        color: #065F46; font-size: 10px; font-weight: 800;
        padding: 2px 8px; border-radius: 50px; margin-top: 4px;
      }

      .qf-dd-stats {
        display: flex; padding: 14px 20px;
        border-bottom: 1px solid #F3F4F6; gap: 0;
      }
      .qf-dd-stat {
        flex: 1; text-align: center;
        border-right: 1px solid #F3F4F6;
      }
      .qf-dd-stat:last-child { border-right: none; }
      .qf-dd-stat .sval {
        font-family: 'Nunito', sans-serif;
        font-size: 18px; font-weight: 900; color: #7C3AED; line-height: 1;
      }
      .qf-dd-stat .slbl {
        font-size: 10px; color: #6B7280; font-weight: 600;
        text-transform: uppercase; letter-spacing: 0.05em; margin-top: 2px;
      }

      .qf-dd-menu { padding: 8px; }
      .qf-dd-item {
        display: flex; align-items: center; gap: 12px;
        padding: 11px 14px; border-radius: 12px;
        font-size: 14px; font-weight: 600; color: #1E1B4B;
        cursor: pointer; transition: background 0.15s;
        font-family: 'Plus Jakarta Sans', sans-serif;
        border: none; background: none; width: 100%; text-align: left;
        text-decoration: none;
      }
      .qf-dd-item:hover { background: #F5F3FF; color: #7C3AED; }
      .qf-dd-item .dd-icon {
        width: 32px; height: 32px; border-radius: 10px;
        background: #F3F4F6; display: flex; align-items: center; justify-content: center;
        font-size: 16px; flex-shrink: 0; transition: background 0.15s;
      }
      .qf-dd-item:hover .dd-icon { background: #EDE9FE; }
      .qf-dd-sep { height: 1px; background: #F3F4F6; margin: 4px 8px; }
      .qf-dd-item.danger { color: #EF4444; }
      .qf-dd-item.danger:hover { background: #FEF2F2; color: #DC2626; }
      .qf-dd-item.danger:hover .dd-icon { background: #FEE2E2; }
    `;
    document.head.appendChild(s);
  }

  /* Replace nav CTA */
  const ctaZone = nav.querySelector('.nav-cta');
  if (!ctaZone) return;

  ctaZone.innerHTML = '';

  const stats = JSON.parse(localStorage.getItem('qf_user_stats') || '{"quizzes":0,"certs":0,"streak":0}');

  ctaZone.innerHTML = `
    <div class="qf-profile-wrap" id="qfProfileWrap">
      <!-- Notification bell -->
      <button class="qf-notif-btn" onclick="event.stopPropagation()" title="Notifications">
        🔔
        <span class="qf-notif-dot"></span>
      </button>

      <!-- Name -->
      <span class="qf-profile-name">${user.name}</span>

      <!-- Avatar -->
      <div class="qf-avatar-btn" id="qfAvatarBtn" onclick="toggleQfDropdown(event)" role="button" aria-expanded="false">
        ${user.initials}
      </div>

      <!-- Dropdown -->
      <div class="qf-dropdown" id="qfDropdown">
        <!-- Header -->
        <div class="qf-dd-header">
          <div class="qf-dd-avatar">${user.initials}</div>
          <div>
            <div class="qf-dd-user-name">${user.name}</div>
            <div class="qf-dd-user-email">${user.email}</div>
            <div class="qf-dd-badge">✅ Active Member</div>
          </div>
        </div>

        <!-- Mini Stats -->
        <div class="qf-dd-stats">
          <div class="qf-dd-stat">
            <div class="sval">${stats.quizzes}</div>
            <div class="slbl">Quizzes</div>
          </div>
          <div class="qf-dd-stat">
            <div class="sval">${stats.certs}</div>
            <div class="slbl">Certs</div>
          </div>
          <div class="qf-dd-stat">
            <div class="sval">${stats.streak}🔥</div>
            <div class="slbl">Streak</div>
          </div>
        </div>

        <!-- Menu items -->
        <div class="qf-dd-menu">
          <a class="qf-dd-item" href="listing.html">
            <span class="dd-icon">🏠</span> My Dashboard
          </a>
          <a class="qf-dd-item" href="listing.html">
            <span class="dd-icon">🎮</span> Browse Quizzes
          </a>
          <a class="qf-dd-item" href="certificate.html">
            <span class="dd-icon">🏅</span> My Certificates
          </a>
          <a class="qf-dd-item" href="#">
            <span class="dd-icon">📊</span> My Progress
          </a>
          <div class="qf-dd-sep"></div>
          <a class="qf-dd-item" href="#">
            <span class="dd-icon">⚙️</span> Account Settings
          </a>
          <a class="qf-dd-item" href="#">
            <span class="dd-icon">🌙</span> Dark Mode
          </a>
          <div class="qf-dd-sep"></div>
          <button class="qf-dd-item danger" onclick="qfLogout()">
            <span class="dd-icon">🚪</span> Sign Out
          </button>
        </div>
      </div>
    </div>
  `;

  /* Toggle dropdown */
  window.toggleQfDropdown = function(e) {
    e.stopPropagation();
    const dd  = document.getElementById('qfDropdown');
    const btn = document.getElementById('qfAvatarBtn');
    const isOpen = dd.classList.contains('open');
    dd.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', !isOpen);
  };

  /* Close on outside click */
  document.addEventListener('click', function() {
    const dd = document.getElementById('qfDropdown');
    if (dd) dd.classList.remove('open');
  });

  /* Logout */
  window.qfLogout = function() {
    localStorage.removeItem('qf_user');
    window.location.href = 'index.html';
  };

})();
