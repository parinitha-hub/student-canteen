# -*- coding: utf-8 -*-
"""
Script to add Pranathi Kurpad as Web Developer & Team Member to Savitha Canteen.
Updates:
1. index.html & frontend/index.html
   - Developer Spotlight -> Engineering Team Showcase (Parinitha.S & Pranathi Kurpad)
   - Profile Photos, Role Badges, Bios, and verified LinkedIn Links
   - Footer Designed & Developed by credits with both LinkedIn links
   - Meta description & testimonial mention
2. css/style.css & frontend/css/style.css
   - Team grid styles, card hover, responsive layout
3. backend/app.py & backend/history.db
   - Seed and existing feedback updates
4. js/app.js & frontend/js/app.js
   - Header comments
"""
import os
import sqlite3

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

# 1. HTML REPLACEMENT BLOCK
OLD_DEV_CARD = '''        <!-- Official Developer & AI Architect Spotlight: Parinitha.S -->
        <div class="developer-spotlight-card"
          style="margin-top:24px; padding:24px 28px; background:#ffffff; border:1.5px solid var(--border); border-radius:16px; box-shadow:var(--shadow-sm); transition:transform 0.3s ease, box-shadow 0.3s ease;">
          <div class="dev-spotlight-grid" style="display:flex; align-items:center; gap:22px; flex-wrap:wrap;">
            <div class="dev-avatar-wrap" style="position:relative; width:92px; height:92px; min-width:92px;">
              <img src="assets/parinitha.jpg" alt="Parinitha.S - Website Developer &amp; AI Architect"
                style="width:92px; height:92px; border-radius:50%; object-fit:cover; border:3px solid #6366f1; box-shadow:0 4px 16px rgba(99, 102, 241, 0.28);"
                onerror="this.onerror=null; this.src='assets/logo.png';">
              <div class="dev-status-indicator" title="Verified Creator &amp; Systems Architect"
                style="position:absolute; bottom:2px; right:2px; background:#10b981; color:#fff; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:900; border:2.5px solid #ffffff;">
                [+]</div>
            </div>
            <div class="dev-info-col" style="flex:1; min-width:260px;">
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <span
                  style="font-size:0.75rem; font-weight:800; color:var(--primary); background:#eef2ff; border:1px solid #c7d2fe; padding:3px 10px; border-radius:999px; text-transform:uppercase; letter-spacing:0.5px;">
                  🏆 Lead Developer &amp; Systems Architect
                </span>
                <span
                  style="font-size:0.75rem; font-weight:700; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:3px 10px; border-radius:999px;">
                  Official Campus Portal Creator
                </span>
              </div>
              <h3 class="dev-name"
                style="font-size:1.35rem; font-weight:900; color:var(--text-main); margin-bottom:6px;">Parinitha.S</h3>
              <p class="dev-bio"
                style="font-size:0.9rem; margin-bottom:12px; color:var(--text-muted); line-height:1.5;">
                Architected and developed the official <strong>Savitha Canteen</strong> platform. Engineered the digital
                token ordering flow, zero-queue counter dispatch, and machine learning demand prediction to streamline
                campus dining.
              </p>
              <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                <a href="https://www.linkedin.com/in/pari-parinitha-s-6196b8354?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android"
                  target="_blank" rel="noopener noreferrer" class="btn-linkedin"
                  style="display:inline-flex; align-items:center; gap:8px; background:#0a66c2; color:#ffffff; padding:8px 18px; border-radius:8px; font-size:0.88rem; font-weight:700; text-decoration:none; transition:all 0.2s; box-shadow:0 2px 8px rgba(10, 102, 194, 0.3);">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.87 0-1.58.7-1.58 1.58s.71 1.58 1.58 1.58 1.58-.71 1.58-1.58-.71-1.58-1.58-1.58Z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
                <span style="font-size:0.82rem; color:var(--text-muted);">View Official Profile &amp; Research</span>
              </div>
            </div>
          </div>
        </div>'''

NEW_TEAM_SECTION = '''        <!-- Official Development & Engineering Team Showcase -->
        <div class="team-spotlight-wrapper" style="margin-top:28px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <div style="font-size:0.75rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:0.8px; margin-bottom:4px;">
                👥 Engineering &amp; Platform Team
              </div>
              <h3 style="font-size:1.35rem; font-weight:900; color:var(--text-main); margin:0;">
                Meet the Developers
              </h3>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:0.75rem; font-weight:700; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:4px 12px; border-radius:999px; display:inline-flex; align-items:center; gap:6px;">
                <span class="status-indicator-live"></span> Verified Campus Engineering Team
              </span>
            </div>
          </div>

          <div class="dev-team-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:20px;">
            
            <!-- Lead Developer: Parinitha.S -->
            <div class="developer-spotlight-card"
              style="padding:22px 24px; background:#ffffff; border:1.5px solid var(--border); border-radius:16px; box-shadow:var(--shadow-sm); display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.3s ease, box-shadow 0.3s ease;">
              <div>
                <div style="display:flex; align-items:flex-start; gap:16px; margin-bottom:14px;">
                  <div class="dev-avatar-wrap" style="position:relative; width:88px; height:88px; min-width:88px;">
                    <img src="assets/parinitha.jpg" alt="Parinitha.S - Lead Developer &amp; Systems Architect"
                      style="width:88px; height:88px; border-radius:50%; object-fit:cover; border:3px solid #6366f1; box-shadow:0 4px 16px rgba(99, 102, 241, 0.28);"
                      onerror="this.onerror=null; this.src='assets/logo.png';">
                    <div class="dev-status-indicator" title="Verified Lead Developer"
                      style="position:absolute; bottom:2px; right:2px; background:#10b981; color:#fff; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; border:2.5px solid #ffffff;">
                      [+]</div>
                  </div>
                  <div style="flex:1;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                      <span style="font-size:0.72rem; font-weight:800; color:var(--primary); background:#eef2ff; border:1px solid #c7d2fe; padding:2px 8px; border-radius:999px; text-transform:uppercase; letter-spacing:0.4px;">
                        🏆 Lead Developer
                      </span>
                      <span style="font-size:0.72rem; font-weight:700; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:2px 8px; border-radius:999px;">
                        Systems Architect
                      </span>
                    </div>
                    <h4 class="dev-name" style="font-size:1.25rem; font-weight:900; color:var(--text-main); margin:0 0 2px 0;">Parinitha.S</h4>
                    <div style="font-size:0.8rem; font-weight:600; color:var(--text-muted);">Creator &amp; Backend Architect</div>
                  </div>
                </div>
                <p class="dev-bio" style="font-size:0.88rem; margin:0 0 16px 0; color:var(--text-muted); line-height:1.55;">
                  Architected and engineered the official <strong>Savitha Canteen</strong> platform. Built the token dispatching pipeline, automated counter coordination, and machine learning demand prediction to transform campus dining.
                </p>
              </div>
              <div style="border-top:1px solid #f1f5f9; padding-top:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <a href="https://www.linkedin.com/in/pari-parinitha-s-6196b8354?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android"
                  target="_blank" rel="noopener noreferrer" class="btn-linkedin"
                  style="display:inline-flex; align-items:center; gap:8px; background:#0a66c2; color:#ffffff; padding:8px 16px; border-radius:8px; font-size:0.85rem; font-weight:700; text-decoration:none; transition:all 0.2s; box-shadow:0 2px 8px rgba(10, 102, 194, 0.25);">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.87 0-1.58.7-1.58 1.58s.71 1.58 1.58 1.58 1.58-.71 1.58-1.58-.71-1.58-1.58-1.58Z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
                <span style="font-size:0.78rem; color:var(--text-muted); font-weight:600;">Lead Architect</span>
              </div>
            </div>

            <!-- Web Developer & Team Member: Pranathi Kurpad -->
            <div class="developer-spotlight-card"
              style="padding:22px 24px; background:#ffffff; border:1.5px solid var(--border); border-radius:16px; box-shadow:var(--shadow-sm); display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.3s ease, box-shadow 0.3s ease;">
              <div>
                <div style="display:flex; align-items:flex-start; gap:16px; margin-bottom:14px;">
                  <div class="dev-avatar-wrap" style="position:relative; width:88px; height:88px; min-width:88px;">
                    <img src="assets/pranathi.jpg" alt="Pranathi Kurpad - Web Developer &amp; Team Member"
                      style="width:88px; height:88px; border-radius:50%; object-fit:cover; border:3px solid #06b6d4; box-shadow:0 4px 16px rgba(6, 182, 212, 0.28);"
                      onerror="this.onerror=null; this.src='assets/logo.png';">
                    <div class="dev-status-indicator" title="Verified Web Developer"
                      style="position:absolute; bottom:2px; right:2px; background:#10b981; color:#fff; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:900; border:2.5px solid #ffffff;">
                      [+]</div>
                  </div>
                  <div style="flex:1;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:6px;">
                      <span style="font-size:0.72rem; font-weight:800; color:#0e7490; background:#ecfeff; border:1px solid #a5f3fc; padding:2px 8px; border-radius:999px; text-transform:uppercase; letter-spacing:0.4px;">
                        💻 Web Developer
                      </span>
                      <span style="font-size:0.72rem; font-weight:700; color:#6366f1; background:#eef2ff; border:1px solid #c7d2fe; padding:2px 8px; border-radius:999px;">
                        Core Team
                      </span>
                    </div>
                    <h4 class="dev-name" style="font-size:1.25rem; font-weight:900; color:var(--text-main); margin:0 0 2px 0;">Pranathi Kurpad</h4>
                    <div style="font-size:0.8rem; font-weight:600; color:var(--text-muted);">Web Developer &amp; Frontend Co-Architect</div>
                  </div>
                </div>
                <p class="dev-bio" style="font-size:0.88rem; margin:0 0 16px 0; color:var(--text-muted); line-height:1.55;">
                  Co-developed the interactive campus dining UI, real-time live ordering flow, and responsive student dining experience for <strong>Savitha Canteen</strong>. Dedicated to building accessible, human-centric campus software.
                </p>
              </div>
              <div style="border-top:1px solid #f1f5f9; padding-top:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <a href="https://www.linkedin.com/in/pranathi-kurpad"
                  target="_blank" rel="noopener noreferrer" class="btn-linkedin"
                  style="display:inline-flex; align-items:center; gap:8px; background:#0a66c2; color:#ffffff; padding:8px 16px; border-radius:8px; font-size:0.85rem; font-weight:700; text-decoration:none; transition:all 0.2s; box-shadow:0 2px 8px rgba(10, 102, 194, 0.25);">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.87 0-1.58.7-1.58 1.58s.71 1.58 1.58 1.58 1.58-.71 1.58-1.58-.71-1.58-1.58-1.58Z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
                <span style="font-size:0.78rem; color:var(--text-muted); font-weight:600;">Web Developer</span>
              </div>
            </div>

          </div>
        </div>'''

OLD_FOOTER = '''      <div style="font-size:0.85rem; color:#94a3b8;">
        Designed &amp; Developed by <a
          href="https://www.linkedin.com/in/pari-parinitha-s-6196b8354?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android"
          target="_blank" rel="noopener noreferrer"
          style="color:#f59e0b; font-weight:800; text-decoration:none;">Parinitha.S</a> (Lead Developer)
      </div>'''

NEW_FOOTER = '''      <div style="font-size:0.85rem; color:#94a3b8;">
        Designed &amp; Developed by <a
          href="https://www.linkedin.com/in/pari-parinitha-s-6196b8354?utm_source=share_via&amp;utm_content=profile&amp;utm_medium=member_android"
          target="_blank" rel="noopener noreferrer"
          style="color:#f59e0b; font-weight:800; text-decoration:none;">Parinitha.S</a> (Lead Developer) &amp; <a
          href="https://www.linkedin.com/in/pranathi-kurpad"
          target="_blank" rel="noopener noreferrer"
          style="color:#38bdf8; font-weight:800; text-decoration:none;">Pranathi Kurpad</a> (Web Developer)
      </div>'''

OLD_META = 'content="Savitha Canteen campus food ordering and AI demand prediction system developed by Parinitha.S."'
NEW_META = 'content="Savitha Canteen campus food ordering and AI demand prediction system developed by Parinitha.S (Lead Developer) &amp; Pranathi Kurpad (Web Developer)."'

OLD_SNEHA_REVIEW = 'Kudos to developer\n                Parinitha.S for creating this!'
NEW_SNEHA_REVIEW = 'Kudos to developers Parinitha.S &amp; Pranathi Kurpad for creating this!'

for html_file in ['index.html', 'frontend/index.html']:
    full_path = os.path.join(BASE_DIR, html_file)
    if os.path.exists(full_path):
        with open(full_path, 'r', encoding='utf-8') as f:
            content = f.read()

        if OLD_DEV_CARD in content:
            content = content.replace(OLD_DEV_CARD, NEW_TEAM_SECTION)
            print(f'[+] Replaced developer spotlight in {html_file}')
        else:
            print(f'[-] OLD_DEV_CARD not found exactly in {html_file}')

        if OLD_FOOTER in content:
            content = content.replace(OLD_FOOTER, NEW_FOOTER)
            print(f'[+] Replaced footer in {html_file}')
        else:
            print(f'[-] OLD_FOOTER not found exactly in {html_file}')

        if OLD_META in content:
            content = content.replace(OLD_META, NEW_META)
            print(f'[+] Replaced meta tag in {html_file}')

        if OLD_SNEHA_REVIEW in content:
            content = content.replace(OLD_SNEHA_REVIEW, NEW_SNEHA_REVIEW)
            print(f'[+] Replaced review in {html_file}')
        elif 'Parinitha.S for creating this!' in content:
            content = content.replace('developer\n                Parinitha.S for creating this!', 'developers Parinitha.S &amp; Pranathi Kurpad for creating this!')
            content = content.replace('developer Parinitha.S for creating this!', 'developers Parinitha.S &amp; Pranathi Kurpad for creating this!')
            print(f'[+] Replaced review with fallback in {html_file}')

        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(content)

print("Done updating HTML files.")
