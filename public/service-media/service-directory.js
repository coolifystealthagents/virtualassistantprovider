if (!customElements.get('service-photo-directory')) {
  customElements.define('service-photo-directory', class extends HTMLElement {
    connectedCallback() {
      const input=this.querySelector('input'),empty=this.querySelector('.sg-empty');
      if(!input || this.dataset.ready) return;
      this.dataset.ready='true';
      this.querySelector('.sg-find').hidden=false;
      const cards=Array.from(this.querySelectorAll('.sg-grid>li'));
      input.addEventListener('input',()=>{
        const words=input.value.trim().toLowerCase().split(/\s+/);
        let visible=0;
        for(const card of cards){card.hidden=!words.every(w=>card.textContent.toLowerCase().includes(w));if(!card.hidden)visible++;}
        empty.hidden=visible>0;
      });
    }
  });
}
