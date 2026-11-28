/**
 * Ultra-Lightweight Smooth Custom Cursor
 * GPU-only transforms, on-demand rAF loop (zero idle CPU/GPU usage)
 */

class LuxuryCursor {
  constructor() {
    this.cursorDot = null;
    this.cursorRing = null;
    this.cursorLabel = null;
    this.wrapper = null;
    this.mouse = { x: -100, y: -100 };
    this.pos = { x: -100, y: -100 };
    this.rafId = null;
    this.visible = false;
    this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!this.isTouch && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.init();
    }
  }

  init() {
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-cursor-wrapper';
    wrapper.innerHTML = `
      <div class="cursor-dot"></div>
      <div class="cursor-ring">
        <span class="cursor-label"></span>
      </div>
    `;
    document.body.appendChild(wrapper);

    this.wrapper = wrapper;
    this.cursorDot = wrapper.querySelector('.cursor-dot');
    this.cursorRing = wrapper.querySelector('.cursor-ring');
    this.cursorLabel = wrapper.querySelector('.cursor-label');

    window.addEventListener('pointermove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      if (!this.visible) {
        this.pos.x = this.mouse.x;
        this.pos.y = this.mouse.y;
        this.visible = true;
        this.wrapper.classList.add('is-visible');
      }

      if (this.cursorDot) {
        this.cursorDot.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;
      }

      if (!this.rafId) {
        this.rafId = requestAnimationFrame(() => this.render());
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      this.visible = false;
      if (this.wrapper) this.wrapper.classList.remove('is-visible');
    }, { passive: true });

    window.addEventListener('mousedown', () => {
      if (this.cursorRing) this.cursorRing.classList.add('is-down');
    }, { passive: true });

    window.addEventListener('mouseup', () => {
      if (this.cursorRing) this.cursorRing.classList.remove('is-down');
    }, { passive: true });

    this.bindHoverElements();
  }

  bindHoverElements() {
    const interactiveSelector = 'a, button, [data-cursor], .chapter-node, .metric-card, .gallery-card, .clickable';
    let lastTarget = null;

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest(interactiveSelector);
      if (target === lastTarget) return;
      lastTarget = target;

      if (target) {
        this.cursorRing.classList.add('is-hover');
        const customText = target.getAttribute('data-cursor');
        if (customText) {
          this.cursorLabel.textContent = customText;
          this.cursorRing.classList.add('has-text');
        } else {
          this.cursorLabel.textContent = '';
          this.cursorRing.classList.remove('has-text');
        }
      } else {
        this.cursorRing.classList.remove('is-hover', 'has-text');
        this.cursorLabel.textContent = '';
      }
    }, { passive: true });
  }

  render() {
    const dx = this.mouse.x - this.pos.x;
    const dy = this.mouse.y - this.pos.y;

    // Crisp, weightless follow with immediate stop when settled
    if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
      this.pos.x = this.mouse.x;
      this.pos.y = this.mouse.y;
      if (this.cursorRing) {
        this.cursorRing.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
      }
      this.rafId = null;
      return;
    }

    const ease = 0.36;
    this.pos.x += dx * ease;
    this.pos.y += dy * ease;

    if (this.cursorRing) {
      this.cursorRing.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
    }

    this.rafId = requestAnimationFrame(() => this.render());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.luxuryCursor = new LuxuryCursor();
});
