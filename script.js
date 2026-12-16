const html = document.documentElement;
const btn = document.getElementById('Tema');
const icone = document.getElementById('iconeTema');

function atualizarIcone() {
    icone.textContent = html.getAttribute('data-bs-theme') === 'dark' ? '☀︎' : '⏾';
}

atualizarIcone();

/*ve o tema que foi escolhido e coloca*/
(function () {
    var tema = localStorage.getItem('tema');
    if (tema) {
        document.documentElement.setAttribute('data-bs-theme', tema);
    }
})();

/*btn que troca claro e escuro*/
btn.addEventListener('click', function () {
    const novo = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', novo);
    localStorage.setItem('tema', novo);
    atualizarIcone();
});
