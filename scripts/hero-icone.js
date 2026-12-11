/* Ajusta o icone do cabecalho (page-hero) para a altura de todo o bloco de texto
   ao lado dele: titulo, descricao e selo. Em telas estreitas o CSS fixa um icone
   menor e este ajuste nao e aplicado. */
(function () {
    var LARGURA_MINIMA = 769;

    function ajustar(grupo) {
        var icone = grupo.querySelector('.page-hero__icon');
        var texto = grupo.querySelector('.page-hero__texto');
        if (!icone || !texto) {
            return;
        }
        if (window.innerWidth < LARGURA_MINIMA) {
            icone.style.width = '';
            icone.style.height = '';
            return;
        }
        // offsetHeight usa a unidade do layout, sem a escala aplicada a pagina
        var altura = texto.offsetHeight;
        // so altera se mudou, para o ajuste convergir sem ciclos
        if (altura > 0 && Math.abs(icone.offsetHeight - altura) > 1) {
            icone.style.width = altura + 'px';
            icone.style.height = altura + 'px';
        }
    }

    function iniciar() {
        var grupos = document.querySelectorAll('.page-hero__grupo');
        Array.prototype.forEach.call(grupos, function (grupo) {
            ajustar(grupo);
            if ('ResizeObserver' in window) {
                new ResizeObserver(function () { ajustar(grupo); })
                    .observe(grupo.querySelector('.page-hero__texto'));
            }
        });
        window.addEventListener('resize', function () {
            Array.prototype.forEach.call(grupos, ajustar);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
    // as fontes web mudam a altura do texto depois de carregar
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            Array.prototype.forEach.call(document.querySelectorAll('.page-hero__grupo'), ajustar);
        });
    }
}());
