const CHAVE = 'todo:tarefas';
let tarefas = JSON.parse(localStorage.getItem(CHAVE) || '[]');

const $lista = document.getElementById('lista');
const $resumo = document.getElementById('resumo');
const $limpar = document.getElementById('limpar');
const $form = document.getElementById('form');
const $nova = document.getElementById('nova');

function salvar() { localStorage.setItem(CHAVE, JSON.stringify(tarefas)); }

function desenhar() {
  $lista.innerHTML = '';
  tarefas.forEach(t => {
    const li = document.createElement('li');
    li.className = t.feita ? 'feita' : '';

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = t.feita;
    check.setAttribute('aria-label', 'Concluir: ' + t.texto);
    check.onchange = () => { t.feita = check.checked; salvar(); desenhar(); };

    const texto = document.createElement('span');
    texto.textContent = t.texto;

    const apagar = document.createElement('button');
    apagar.textContent = '✕';
    apagar.setAttribute('aria-label', 'Apagar: ' + t.texto);
    apagar.onclick = () => { tarefas = tarefas.filter(x => x.id !== t.id); salvar(); desenhar(); };

    li.append(check, texto, apagar);
    $lista.append(li);
  });

  const pendentes = tarefas.filter(t => !t.feita).length;
  $resumo.textContent = tarefas.length
    ? `${pendentes} pendente(s) de ${tarefas.length}`
    : 'Nenhuma tarefa ainda. Adicione a primeira acima.';
  $limpar.hidden = !tarefas.some(t => t.feita);
}

$form.onsubmit = e => {
  e.preventDefault();
  const texto = $nova.value.trim();
  if (!texto) return;
  tarefas.unshift({ id: Date.now(), texto, feita: false });
  $nova.value = '';
  salvar(); desenhar();
};

$limpar.onclick = () => { tarefas = tarefas.filter(t => !t.feita); salvar(); desenhar(); };

desenhar();

// Registra o service worker (necessário para funcionar offline e instalar)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
