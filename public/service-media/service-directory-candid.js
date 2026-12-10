if (!customElements.get('service-photo-directory')) {
  customElements.define('service-photo-directory', class extends HTMLElement {
    connectedCallback() {
      const input = this.querySelector('input');
      if (!input || this.dataset.ready) return;
      this.dataset.ready = 'true';
      this.querySelector('.sg-find').hidden = false;
      const items = [...this.querySelectorAll('.sg-grid > li')];
      const nav = document.createElement('nav');
      nav.className = 'sg-pages';
      nav.setAttribute('aria-label', 'Service list pages');
      nav.innerHTML = '<button type="button">Previous</button><span aria-live="polite"></span><button type="button">Next</button>';
      this.append(nav);
      const [previous, next] = nav.querySelectorAll('button');
      const status = nav.querySelector('span');
      const grid = this.querySelector('.sg-grid');
      let page = 0;
      function render() {
        const words = input.value.trim().toLowerCase().split(/\s+/);
        const matches = items.filter(item => words.every(word => item.textContent.toLowerCase().includes(word)));
        const offset = page * 6;
        const visible = new Set(matches.slice(offset, offset + 6));
        items.forEach(item => { item.hidden = !visible.has(item); });
        nav.hidden = !matches.length;
        previous.disabled = page === 0;
        next.disabled = offset + 6 >= matches.length;
        status.textContent = matches.length ? (offset + 1) + '–' + Math.min(offset + 6, matches.length) + ' of ' + matches.length + ' services' : '';
        grid.parentNode.querySelector('.sg-empty').hidden = matches.length > 0;
      }
      input.addEventListener('input', () => { page = 0; render(); });
      function change(delta) {
        page += delta; render();
        const link = grid.querySelector('li:not([hidden]) a');
        link.focus({preventScroll:true});
        grid.scrollIntoView({block:'start'});
      }
      previous.onclick = () => change(-1);
      next.onclick = () => change(1);
      render();
    }
  });
}
