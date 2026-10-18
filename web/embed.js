/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

(function () {
  'use strict';

  if (window.KargoKapimdaWidget) {
    return;
  }

  const DEFAULT_CONFIG = {
    apiBaseUrl: window.location.origin || 'https://kargokapimda.vercel.app',
    merchantId: 'mch_boutique_01',
    themeColor: '#0ea5e9',
    lang: 'tr'
  };

  class KargoKapimdaWidget {
    constructor(userConfig = {}) {
      this.config = { ...DEFAULT_CONFIG, ...userConfig };
      this.init();
    }

    init() {
      this.injectStyles();
      this.mountButtons();
    }

    injectStyles() {
      if (document.getElementById('kk-embed-styles')) return;
      const style = document.createElement('style');
      style.id = 'kk-embed-styles';
      style.textContent = `
        .kk-try-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(135deg, #0284c7, #0369a1);
          color: #ffffff;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 12px 20px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
          transition: all 0.2s ease;
          margin-top: 8px;
        }
        .kk-try-button:hover {
          background: linear-gradient(135deg, #0369a1, #075985);
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(2, 132, 199, 0.45);
        }
        .kk-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(4px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .kk-modal-card {
          background: #ffffff;
          border-radius: 20px;
          max-width: 480px;
          width: 100%;
          padding: 24px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          font-family: system-ui, -apple-system, sans-serif;
          color: #0f172a;
          position: relative;
        }
      `;
      document.head.appendChild(style);
    }

    mountButtons() {
      const targets = document.querySelectorAll('[data-kargokapimda-widget], #kargo-kapimda-widget');
      targets.forEach(target => {
        if (target.dataset.kkMounted) return;
        target.dataset.kkMounted = 'true';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kk-try-button';
        btn.innerHTML = `<span>⚡</span> ${this.config.lang === 'en' ? 'Try 2-3 Sizes at Door' : 'Kapında 2-3 Beden Dene'}`;
        btn.addEventListener('click', () => {
          this.openModal({
            productId: target.dataset.productId || 'prod-001',
            title: target.dataset.productTitle || 'Premium Ürün',
            price: Number(target.dataset.productPrice || 2500),
            sizes: (target.dataset.sizes || 'S,M,L,XL').split(',')
          });
        });
        target.appendChild(btn);
      });
    }

    openModal(product) {
      const overlay = document.createElement('div');
      overlay.className = 'kk-modal-overlay';
      overlay.id = 'kk-active-modal';

      const isEn = this.config.lang === 'en';
      overlay.innerHTML = `
        <div class="kk-modal-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:20px;">⚡</span>
              <h3 style="margin:0; font-size:18px; font-weight:700;">${isEn ? 'Try at Doorstep' : 'Kapında Prova'}</h3>
            </div>
            <button id="kk-close-btn" style="background:none; border:none; font-size:20px; cursor:pointer; color:#64748b;">✕</button>
          </div>
          <p style="font-size:13px; color:#475569; margin-bottom:16px;">
            ${isEn
              ? 'Select 2 or 3 sizes. Courier brings all of them to your door and waits 15 minutes while you try in front of your mirror!'
              : '2 veya 3 beden seçin. Kurye hepsini kapınıza getirir, aynanızda denerken 15 dakika bekler; sadece uyanı alırsınız!'}
          </p>
          <div style="background:#f8fafc; padding:12px; border-radius:12px; margin-bottom:16px;">
            <div style="font-weight:600; font-size:14px;">${product.title}</div>
            <div style="color:#0284c7; font-weight:700; font-size:15px; margin-top:4px;">₺${product.price.toLocaleString('tr-TR')}</div>
          </div>
          <div style="margin-bottom:16px;">
            <label style="display:block; font-size:12px; font-weight:600; color:#334155; margin-bottom:6px;">
              ${isEn ? 'Select Sizes to Try (Max 3):' : 'Denecek Bedenleri Seçin (En fazla 3):'}
            </label>
            <div style="display:flex; gap:8px; flex-wrap:wrap;" id="kk-size-options">
              ${product.sizes.map(s => `
                <label style="display:inline-flex; align-items:center; gap:6px; background:#f1f5f9; padding:8px 14px; border-radius:8px; cursor:pointer; font-size:13px; font-weight:600;">
                  <input type="checkbox" name="kk-size" value="${s.trim()}"> ${s.trim()}
                </label>
              `).join('')}
            </div>
          </div>
          <div style="background:#eff6ff; border-left:4px solid #0284c7; padding:10px 12px; border-radius:6px; font-size:12px; color:#1e40af; margin-bottom:18px;">
            ${isEn 
              ? '🛡️ Fitting Fee Protection: Fitting is 100% FREE if you purchase at least 1 item.' 
              : '🛡️ Güvence Kalkanı: En az 1 parça satın alırsanız kapıda prova 0 TL (ÜCRETSİZ) dir.'}
          </div>
          <button id="kk-submit-btn" class="kk-try-button" style="width:100%; margin-top:0;">
            ${isEn ? 'Proceed to Doorstep Dispatch' : 'Kapıda Dene Siparişini Tamamla'}
          </button>
        </div>
      `;

      document.body.appendChild(overlay);

      overlay.querySelector('#kk-close-btn').addEventListener('click', () => {
        overlay.remove();
      });

      overlay.querySelector('#kk-submit-btn').addEventListener('click', () => {
        const checked = Array.from(overlay.querySelectorAll('input[name="kk-size"]:checked')).map(el => el.value);
        if (checked.length === 0) {
          alert(isEn ? 'Please select at least 1 size to try.' : 'Lütfen denemek için en az 1 beden seçin.');
          return;
        }
        overlay.innerHTML = `
          <div class="kk-modal-card" style="text-align:center; padding:32px 24px;">
            <div style="font-size:48px; margin-bottom:12px;">🎉</div>
            <h3 style="font-size:20px; font-weight:700; margin-bottom:8px;">${isEn ? 'Courier Dispatched!' : 'Kuryeniz Yola Çıktı!'}</h3>
            <p style="font-size:14px; color:#475569; margin-bottom:20px;">
              ${isEn 
                ? `Sizes (${checked.join(', ')}) are on the way to your door with live tracking.` 
                : `Seçtiğiniz bedenler (${checked.join(', ')}) kurye ile kapınıza yönlendirildi.`}
            </p>
            <button id="kk-done-btn" class="kk-try-button" style="width:100%;">
              ${isEn ? 'Done' : 'Harika, Anladım'}
            </button>
          </div>
        `;
        overlay.querySelector('#kk-done-btn').addEventListener('click', () => overlay.remove());
      });
    }
  }

  // Auto-init on script load
  const currentScript = document.currentScript;
  const scriptMerchantId = currentScript ? currentScript.getAttribute('data-merchant-id') : null;
  const scriptLang = currentScript ? currentScript.getAttribute('data-lang') : 'tr';

  window.KargoKapimdaWidget = KargoKapimdaWidget;
  window.addEventListener('DOMContentLoaded', () => {
    new KargoKapimdaWidget({
      merchantId: scriptMerchantId || 'mch_boutique_01',
      lang: scriptLang || 'tr'
    });
  });
})();
