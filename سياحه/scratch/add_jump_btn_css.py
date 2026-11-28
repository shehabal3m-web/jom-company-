import sys

sys.stdout.reconfigure(encoding='utf-8')

btn_css = '''
.btn-place-map-jump {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.35);
  color: var(--color-gold-300);
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-place-map-jump:hover {
  background: rgba(212, 175, 55, 0.25);
  border-color: var(--color-gold-300);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}
'''

with open('css/components.css', 'a', encoding='utf-8') as f:
    f.write('\n' + btn_css + '\n')

print("Added btn-place-map-jump styling to css/components.css")
