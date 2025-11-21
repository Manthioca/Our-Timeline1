// script.js (FINAL - COMPLETO E FUNCIONAL)

// ===================================
// VARIÁVEIS PRINCIPAIS
// ===================================
const dataInicioStr = document.getElementById('data-inicio').textContent;
const dataInicio = new Date(dataInicioStr);
const dataCasamentoStr = document.getElementById('data-casamento').textContent;
const dataCasamento = new Date(dataCasamentoStr);

const tempoTotalEl = document.getElementById('tempo-total');
const mainContentEl = document.getElementById('main-content');
const progressoTextoEl = document.getElementById('progresso-texto');
const barraInternaEl = document.getElementById('barra-interna');
const mensagemPrincipalEl = document.getElementById('mensagem-principal');
const contadorTituloEl = document.getElementById('contador-titulo');


// ===================================
// 1. Lógica do Carrossel (Slideshow Automático)
// ===================================
let slideIndex = 1;

function plusSlides(n) { showSlides(slideIndex += n); }
window.plusSlides = plusSlides;

function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex - 1].style.display = "block";
}

function autoSlide() {
    let slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) { slideIndex = 1 }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(autoSlide, 5000);
}

showSlides(slideIndex);
autoSlide();


// ===================================
// 2. Lógica do Contador de Tempo e Casamento
// ===================================

function formatarTempo(valor, unidade) {
    return `${valor} ${unidade}${valor !== 1 ? 's' : ''}`;
}

function atualizarContadorEDinamica() {
    const hoje = new Date();
    const diferencaMs = hoje.getTime() - dataInicio.getTime();
    const segundosTotal = Math.floor(diferencaMs / 1000);
    const diasTotal = Math.floor(segundosTotal / (60 * 60 * 24));

    const segundos = segundosTotal % 60;
    const minutos = Math.floor(segundosTotal / 60) % 60;
    const horas = Math.floor(segundosTotal / (60 * 60)) % 24;

    const anosAproximados = Math.floor(diasTotal / 365.25);
    let diasRestantes = diasTotal - Math.floor(anosAproximados * 365.25);
    const mesesAproximados = Math.floor(diasRestantes / 30.44);
    diasRestantes = diasRestantes - Math.floor(mesesAproximados * 30.44);

    const tempoFormatado = `${formatarTempo(anosAproximados, 'ano')}, ${formatarTempo(mesesAproximados, 'mês')}, ${formatarTempo(diasRestantes, 'dia')}, ${formatarTempo(horas, 'hora')}, ${formatarTempo(minutos, 'minuto')} e ${formatarTempo(segundos, 'segundo')}`;
    tempoTotalEl.textContent = tempoFormatado;


    // LÓGICA DE TEMPO DE CASADOS E PROGRESSO
    const msAteCasamento = dataCasamento.getTime() - hoje.getTime();

    if (msAteCasamento > 0) {
        // --- SE AINDA NÃO CASOU --- (Lógica não utilizada no seu caso, mas mantida)
        const diasAteCasamento = Math.ceil(msAteCasamento / (1000 * 60 * 60 * 24));

        const totalMsNamoro = dataCasamento.getTime() - dataInicio.getTime();
        const progressoMs = hoje.getTime() - dataInicio.getTime();
        const progressoPorcentagem = (progressoMs / totalMsNamoro) * 100;

        barraInternaEl.style.width = `${progressoPorcentagem.toFixed(2)}%`;
        progressoTextoEl.textContent = `🤵👰 Faltam ${diasAteCasamento} dias para o nosso Casamento!`;

    } else {
        // --- SE JÁ CASOU (CASO ATUAL) ---
        const msCasados = hoje.getTime() - dataCasamento.getTime();
        const diasCasados = Math.floor(msCasados / (1000 * 60 * 60 * 24));

        const aniversarioCasamento = new Date(hoje.getFullYear(), dataCasamento.getMonth(), dataCasamento.getDate());
        let proximoAniversarioCasamento = aniversarioCasamento.getTime() < hoje.getTime() ?
            new Date(hoje.getFullYear() + 1, dataCasamento.getMonth(), dataCasamento.getDate()) :
            aniversarioCasamento;

        const msRestantesCasamento = proximoAniversarioCasamento.getTime() - hoje.getTime();
        const diasRestantesAteAnivCasamento = Math.ceil(msRestantesCasamento / (1000 * 60 * 60 * 24));

        const totalDiasCiclo = (proximoAniversarioCasamento.getTime() - new Date(proximoAniversarioCasamento.getFullYear() - 1, dataCasamento.getMonth(), dataCasamento.getDate()).getTime()) / (1000 * 60 * 60 * 24);
        const diasPassadosCiclo = totalDiasCiclo - diasRestantesAteAnivCasamento;
        const progressoPorcentagem = (diasPassadosCiclo / totalDiasCiclo) * 100;

        barraInternaEl.style.width = `${progressoPorcentagem.toFixed(2)}%`;

        const anosCasados = Math.floor(diasCasados / 365.25);

        if (diasRestantesAteAnivCasamento === 0) {
            progressoTextoEl.textContent = `🎉 HOJE É ANIVERSÁRIO DE ${anosCasados} ANOS DE CASAMENTO! 🎉`;
        } else {
            progressoTextoEl.textContent = `🤵👰 Faltam ${diasRestantesAteAnivCasamento} dias para o nosso próximo Aniversário de Casamento (${anosCasados + 1} anos)!`;
        }

        contadorTituloEl.textContent = "Nós nos amamos há:";
        mensagemPrincipalEl.textContent = "Nossa união é a maior prova do nosso amor. Que venham muitos anos de felicidade, meu amor!";
    }

    // 2.3. LÓGICA DE TEMAS ADAPTATIVOS
    mainContentEl.className = '';

    if (diasRestantesAteAnivCasamento === 0) {
        mainContentEl.classList.add('theme-aniversario');
    } else if (anosAproximados >= 3) {
        mainContentEl.classList.add('theme-claro');
    } else {
        mainContentEl.classList.add('dark-mode');
    }
}

atualizarContadorEDinamica();
setInterval(atualizarContadorEDinamica, 1000);


// script.js (Seção 3. Lógica do Áudio - CORRIGIDA E FINAL)
// ===================================
// 3. Lógica do Áudio Restaurada (MP3)
// ===================================

// É crucial que estas variáveis sejam capturadas
const audioPlayer = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');

if (audioPlayer && playBtn && playIcon) {

    // Tenta dar o Play Imediatamente (Permissão dada pelo clique em start.html)
    audioPlayer.play().then(() => {
        // Se o autoplay funcionar, muda o ícone para PAUSE (❚❚)
        playIcon.innerHTML = '❚❚';
    }).catch(error => {
        // Se falhar (autoplay bloqueado), o ícone permanece em PLAY (▶)
        // O usuário deve clicar
    });

    // Adiciona o listener de clique no botão estilizado
    playBtn.addEventListener('click', () => {
        // Alterna entre play e pause e muda o ícone
        if (audioPlayer.paused) {
            audioPlayer.play();
            playIcon.innerHTML = '❚❚'; // Ícone de pause
        } else {
            audioPlayer.pause();
            playIcon.innerHTML = '▶'; // Ícone de play
        }
    });

} else {
    // Se algum elemento não foi encontrado, é um erro de HTML/ID, mas evitamos travar o script.
    console.error("Erro: Um ou mais elementos do player (audio-player, play-btn, play-icon) não foram encontrados no DOM.");
}

// O restante do seu script (Contador, Slideshow) continua intacto acima.