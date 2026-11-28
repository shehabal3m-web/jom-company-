import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('index.html', 'r', encoding='utf-8') as f:
    txt = f.read()

# Replace the SVG brand emblem + surrounding markup with shell image
old = '<svg class="menu-brand-emblem"'
idx = txt.find(old)
# Find end of that svg tag
end_idx = txt.find('</svg>', idx) + len('</svg>')
svg_block = txt[idx:end_idx]

shell_img = '<img src="assets/shell.png" class="menu-brand-shell" alt="shell" draggable="false">'

new_txt = txt[:idx] + shell_img + txt[end_idx:]

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_txt)

print("Replaced SVG with shell image in index.html")
