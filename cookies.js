'use strict';

/* ==========================================================
   ALINE JOIAS · Aviso de cookies + Google Analytics
   O Google Analytics só é carregado DEPOIS que o visitante aceita.
   A escolha fica salva neste navegador (localStorage).
   Este arquivo substitui o analytics.js.
   ========================================================== */

const GA_ID = 'G-6L52KDC3JQ';
const CHAVE_COOKIES = 'alinejoias_cookies'; // guarda 'aceito' ou 'recusado'

(function () {
  /* ---------- ESCOLHA SALVA ---------- */
  function lerEscolha() {
    try { return localStorage.getItem(CHAVE_COOKIES); } catch (e) { return null; }
  }

  function salvarEscolha(valor) {
    try { localStorage.setItem(CHAVE_COOKIES, valor); } catch (e) { /* sem armazenamento: pergunta de novo na próxima visita */ }
  }

  /* ---------- GOOGLE ANALYTICS ---------- */
  function carregarAnalytics() {
    window['ga-disable-' + GA_ID] = false;
    if (window.__gaCarregado) return;
    window.__gaCarregado = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  // Quem recusa (ou volta atrás) para de ser medido e os cookies do Analytics são apagados
  function desativarAnalytics() {
    window['ga-disable-' + GA_ID] = true;

    const host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      const nome = c.split('=')[0].trim();
      if (nome === '_ga' || nome.indexOf('_ga_') === 0 || nome === '_gid') {
        const vencido = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = vencido;
        document.cookie = vencido + '; domain=' + host;
        document.cookie = vencido + '; domain=.' + host;
      }
    });
  }

  /* ---------- AVISO NA TELA ---------- */
  let banner = null;

  function fecharAviso() {
    if (!banner) return;
    const alvo = banner;
    banner = null;
    alvo.classList.remove('is-open');
    setTimeout(function () { alvo.remove(); }, 350);
  }

  function escolher(valor) {
    salvarEscolha(valor);
    if (valor === 'aceito') carregarAnalytics();
    else desativarAnalytics();
    fecharAviso();
  }

  function mostrarAviso() {
    if (banner) return;

    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Aviso de cookies');
    banner.innerHTML =
      '<h2>Cookies e privacidade</h2>' +
      '<p>Usamos o Google Analytics, que grava cookies, apenas para entender como o catálogo é visitado e melhorá-lo. ' +
      'Só ativamos se você aceitar, e você pode mudar de ideia quando quiser em “Preferências de cookies”, no rodapé.</p>' +
      '<div class="cookie-actions">' +
        '<button type="button" class="btn secondary" data-escolha="recusado">Recusar</button>' +
        '<button type="button" class="btn" data-escolha="aceito">Aceitar</button>' +
      '</div>';

    banner.addEventListener('click', function (e) {
      const botao = e.target.closest('[data-escolha]');
      if (botao) escolher(botao.dataset.escolha);
    });

    document.body.appendChild(banner);
    requestAnimationFrame(function () {
      if (banner) banner.classList.add('is-open');
    });
  }

  /* ---------- INÍCIO ---------- */
  function iniciar() {
    const escolha = lerEscolha();

    if (escolha === 'aceito') carregarAnalytics();
    else if (escolha === 'recusado') window['ga-disable-' + GA_ID] = true;
    else mostrarAviso();

    const link = document.getElementById('abrirCookies');
    if (link) link.addEventListener('click', mostrarAviso);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
