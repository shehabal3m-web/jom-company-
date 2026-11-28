import sys
sys.stdout.reconfigure(encoding='utf-8')

shell_css = '''
/* ─── Shell Brand Logo ─────────────────────────────── */
.menu-brand-shell {
  width: 42px;
  height: 42px;
  object-fit: contain;
  filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.55));
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s;
  flex-shrink: 0;
}

.menu-brand-link:hover .menu-brand-shell {
  transform: rotate(-12deg) scale(1.12);
  filter: drop-shadow(0 0 14px rgba(212, 175, 55, 0.85));
}
'''

with open('css/components.css', 'a', encoding='utf-8') as f:
    f.write('\n' + shell_css + '\n')

print("Shell logo CSS added to components.css")
