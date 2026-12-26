function verificarResposta(botao, resposta) {

    const pergunta = botao.closest('.pergunta1, #pergunta2, #pergunta3, #pergunta4, #pergunta5, #pergunta6, #pergunta7, #pergunta8, #pergunta9, #pergunta10');
    const botoes = pergunta.querySelectorAll('.resposta');

    // Impede clicar em mais de uma resposta
    botoes.forEach(function(botao) {
        botao.disabled = true;
    });

    if (resposta === 'certa') {

        botao.classList.add('certa');

        setTimeout(function() {
            proximaPergunta();
        }, 1000);

    } else {

    botao.classList.add('errada');

    setTimeout(function() {

        // Esconde todas as perguntas
        document.querySelectorAll(
            '.pergunta1, #pergunta2, #pergunta3, #pergunta4, #pergunta5, #pergunta6, #pergunta7, #pergunta8, #pergunta9, #pergunta10'
        ).forEach(function(item) {
            item.style.display = 'none';
        });

        // Esconde o título e o subtítulo
        document.querySelector('.titulo').style.display = 'none';
        document.querySelector('.subtitulo').style.display = 'none';

        // Exibe a mensagem
        const mensagem = document.getElementById('mensagemErro');

        mensagem.style.setProperty('display', 'block', 'important');

    }, 1000);

}
}


function proximaPergunta() {

    const pergunta1 = document.querySelector('.pergunta1');
    const pergunta2 = document.getElementById('pergunta2');
    const pergunta3 = document.getElementById('pergunta3');
    const pergunta4 = document.getElementById('pergunta4');
    const pergunta5 = document.getElementById('pergunta5');
    const pergunta6 = document.getElementById('pergunta6');
    const pergunta7 = document.getElementById('pergunta7');
    const pergunta8 = document.getElementById('pergunta8');
    const pergunta9 = document.getElementById('pergunta9');
    const pergunta10 = document.getElementById('pergunta10');

    if (pergunta1.style.display !== 'none') {

        pergunta1.style.display = 'none';
        pergunta2.style.display = 'block';

    } else if (pergunta2.style.display !== 'none') {

        pergunta2.style.display = 'none';
        pergunta3.style.display = 'block';

    } else if (pergunta3.style.display !== 'none') {

        pergunta3.style.display = 'none';
        pergunta4.style.display = 'block';
    
    } else if (pergunta4.style.display !== 'none') {

        pergunta4.style.display = 'none';
        pergunta5.style.display = 'block';

    } else if (pergunta5.style.display !== 'none') {

        pergunta5.style.display = 'none';
        pergunta6.style.display = 'block';

    } else if (pergunta6.style.display !== 'none') {

        pergunta6.style.display = 'none';
        pergunta7.style.display = 'block';

    } else if (pergunta7.style.display !== 'none') {

        pergunta7.style.display = 'none';
        pergunta8.style.display = 'block';

    } else if (pergunta8.style.display !== 'none') {

        pergunta8.style.display = 'none';
        pergunta9.style.display = 'block';

    } else if (pergunta9.style.display !== 'none') {

        pergunta9.style.display = 'none';
        pergunta10.style.display = 'block';

    } else if (pergunta10.style.display !== 'none') {

        pergunta10.style.display = 'none';
        alert('Parabéns! Você completou o quiz!');
        location.reload();
    }

  

}