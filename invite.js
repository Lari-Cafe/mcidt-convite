
const open = document.getElementById('open');
const section = document.getElementById('codigo');
const field = document.getElementById('invite');
const status = document.getElementById('status');
const code = location.hash.slice(1).replace(/-/g, '').toUpperCase();

if (/^[0-9A-F]{12}$/.test(code)) {
  const fallback = new URL(location.href);
  fallback.searchParams.set('instalar', '1');
  open.href = 'intent://invite/' + code + '#Intent;scheme=mcidt;package=com.mimoamimo.app;'
    + 'S.browser_fallback_url=' + encodeURIComponent(fallback.href) + ';end';
  open.removeAttribute('hidden');
  section.removeAttribute('hidden');
  field.value = code.match(/.{4}/g).join('-');

  if (new URL(location.href).searchParams.has('instalar')) {
    document.getElementById('description').textContent =
      'Instale ou atualize o app. Depois volte a esta página e toque em Abrir no Android.';
  }

  document.getElementById('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = 'Código copiado.';
    } catch {
      field.focus();
      field.select();
      status.textContent = 'Selecione e copie o código para usar no app.';
    }
  });
} else {
  document.getElementById('description').textContent = new URL(location.href).searchParams.has('instalar')
    ? 'Baixe a versão atual para instalar por cima do MCIDT.'
    : 'Peça à pessoa que criou a dupla o link completo do convite.';
}
