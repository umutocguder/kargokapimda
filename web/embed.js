/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 *
 * <eleven-doors name="Long wool coat" price="3450" sizes="S,M,L"></eleven-doors>
 * Fires "11doors:sizes" with { id, name, price, sizes }. The shop answers with event.preventDefault().
 */
(() => {
  const TEXTS = {
    tr: { open: 'Kapında dene', title: 'Hangi bedenleri deneyeceksin?', rule: 'En çok {max} beden seç. Kurye kapıda {minutes} dakika bekler, yalnız aldığını ödersin.', fee: 'Hiçbirini almazsan {fee} bekleme bedeli ödersin.', send: 'Seçimi gönder', close: 'Kapat', loose: 'Mağaza bu düğmeyi sepetine henüz bağlamadı. Seçimin gönderilmedi.' },
    en: { open: 'Try at your door', title: 'Which sizes do you want to try?', rule: 'Pick up to {max} sizes. The courier waits {minutes} minutes at the door and you pay only for what you keep.', fee: 'If you keep nothing there is a waiting fee of {fee}.', send: 'Send my choice', close: 'Close', loose: 'The shop has not connected this button to its cart yet. Your choice was not sent.' }
  };
  const CSS = `
    :host { display: inline-block; }
    :host([hidden]) { display: none; }
    * { box-sizing: border-box; font: inherit; color: inherit; }
    button { min-height: 48px; padding: 9px 22px; border: 2px solid #2b2147; border-radius: 26px; background: #fff; color: #2b2147; font-weight: 600; line-height: 1.25; cursor: pointer; }
    button:hover { background: #f1eff6; }
    button:focus-visible { outline: 3px solid #6f6695; outline-offset: 3px; }
    button[aria-pressed=true], .send { background: #2b2147; color: #fff; }
    button[aria-pressed=true]:hover, .send:hover { background: #6f6695; }
    button:disabled { opacity: .55; cursor: not-allowed; }
    dialog { width: min(100% - 32px, 460px); padding: 28px; border: 0; border-radius: 8px; background: #fff; color: #2b2147; line-height: 1.5; text-align: left; }
    dialog::backdrop { background: rgb(18 11 38 / .78); }
    h2 { margin: 0 0 6px; font-size: 1.3rem; font-weight: 700; line-height: 1.2; }
    p { margin: 14px 0 0; }
    .sizes, .end { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
    .sizes button { min-width: 56px; padding-inline: 14px; }
    .loose { padding: 12px 14px; border-radius: 6px; background: #fbefd6; color: #5f3e00; }`;

  const make = (tag, props = {}, ...children) => {
    const element = Object.assign(document.createElement(tag), props);
    element.append(...children);
    return element;
  };

  customElements.define('eleven-doors', class extends HTMLElement {
    static observedAttributes = ['name', 'price', 'sizes', 'max', 'minutes', 'min-price', 'fee', 'lang'];

    connectedCallback() {
      if (!this.shadowRoot) {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(CSS);
        this.attachShadow({ mode: 'open' }).adoptedStyleSheets = [sheet];
      }
      this.render();
    }

    attributeChangedCallback() {
      if (this.shadowRoot) this.render();
    }

    number(name, fallback) {
      const value = Number(this.getAttribute(name));
      return value > 0 ? value : fallback;
    }

    render() {
      const english = (this.lang || document.documentElement.lang).startsWith('en');
      const text = TEXTS[english ? 'en' : 'tr'];
      const money = (amount) => `${amount.toLocaleString(english ? 'en-GB' : 'tr-TR')} TL`;
      const price = this.number('price', 0);
      const max = this.number('max', 3);
      const fee = this.number('fee', 0);
      const name = this.getAttribute('name') ?? '';
      const sizes = (this.getAttribute('sizes') ?? '').split(',').map((size) => size.trim()).filter(Boolean);
      const chosen = new Set();

      const send = make('button', { type: 'button', className: 'send', textContent: text.send, disabled: true });
      const loose = make('p', { className: 'loose', textContent: text.loose, hidden: true });
      loose.setAttribute('role', 'status');
      const buttons = sizes.map((size) => {
        const button = make('button', { type: 'button', textContent: size, ariaPressed: 'false' });
        button.addEventListener('click', () => {
          if (!chosen.delete(size)) chosen.add(size);
          button.ariaPressed = String(chosen.has(size));
          for (const other of buttons) other.disabled = chosen.size >= max && !chosen.has(other.textContent);
          send.disabled = !chosen.size;
          loose.hidden = true;
        });
        return button;
      });
      const close = make('button', { type: 'button', textContent: text.close });
      const dialog = make('dialog', { ariaLabel: text.title },
        make('h2', { textContent: text.title }), `${name}${price ? `, ${money(price)}` : ''}`,
        make('div', { className: 'sizes' }, ...buttons),
        make('p', { textContent: text.rule.replace('{max}', max).replace('{minutes}', this.number('minutes', 15)) }),
        ...(fee ? [make('p', { textContent: text.fee.replace('{fee}', money(fee)) })] : []),
        loose, make('div', { className: 'end' }, send, close));
      const open = make('button', { type: 'button', textContent: text.open });

      open.addEventListener('click', () => dialog.showModal());
      close.addEventListener('click', () => dialog.close());
      send.addEventListener('click', () => {
        const detail = { id: this.id || null, name, price, sizes: sizes.filter((size) => chosen.has(size)) };
        const taken = !this.dispatchEvent(new CustomEvent('11doors:sizes', { bubbles: true, cancelable: true, detail }));
        if (taken) dialog.close(); else loose.hidden = false;
      });

      this.hidden = !sizes.length || price < this.number('min-price', 0);
      this.shadowRoot.replaceChildren(open, dialog);
    }
  });
})();
