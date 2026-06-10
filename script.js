// ========== QUIZ COM MINI HISTÓRIAS ==========
// Banco de perguntas com mini histórias sobre desperdício de água

const perguntas = [
    {
        texto: "📖 Maria tem uma pequena fazenda e irriga suas plantas das 10h às 14h, sob sol forte. Metade da água evapora antes de chegar às raízes. O que ela deveria fazer?",
        alternativas: [
            "Irrigar no início da manhã ou à noite",
            "Aumentar o tempo de irrigação",
            "Usar mangueira sem controle",
            "Irrigar ao meio-dia"
        ],
        correta: 0,
        explicacao: "✅ Correto! Irrigar no início da manhã ou à noite reduz a evaporação e economiza muita água."
    },
    {
        texto: "📖 João percebeu que seu sistema de irrigação tem vazamentos e goteiras. Ele continua usando assim porque 'não é muita água'. Qual é o problema?",
        alternativas: [
            "Vazamento não gasta tanta água",
            "Pequenos vazamentos podem desperdiçar milhares de litros por mês",
            "Água é infinita no campo",
            "Não tem solução para vazamentos"
        ],
        correta: 1,
        explicacao: "✅ Correto! Um pequeno gotejamento pode desperdiçar até 5 mil litros de água por mês. Sempre conserte vazamentos!"
    },
    {
        texto: "📖 A fazenda do Sr. Antônio usa irrigação por aspersão antiga, que molha até as estradas. Ele quer modernizar. Qual técnica economiza mais água?",
        alternativas: [
            "Irrigação por inundação",
            "Irrigação por gotejamento",
            "Jogar água com balde",
            "Não fazer nada"
        ],
        correta: 1,
        explicacao: "✅ Correto! A irrigação por gotejamento leva água direto à raiz, economizando até 70% em comparação com métodos antigos."
    },
    {
        texto: "📖 Clara tem uma cisterna que coleta água da chuva, mas não a utiliza na plantação. Ela usa apenas água tratada. O que ela deveria fazer?",
        alternativas: [
            "Despejar a água da chuva fora",
            "Usar a água da chuva para irrigar",
            "Beber água da chuva",
            "Ignorar a cisterna"
        ],
        correta: 1,
        explicacao: "✅ Correto! Reutilizar água da chuva reduz o consumo de água potável na agricultura e é sustentável."
    },
    {
        texto: "📖 A plantação de milho do Zé está sempre úmida, mas ele irriga todos os dias por 6 horas. O solo já está encharcado. Qual o erro?",
        alternativas: [
            "Irrigar demais afoga as raízes e desperdiça água",
            "Quanto mais água, melhor",
            "Solo encharcado é sinal de saúde",
            "Isso não afeta a produção"
        ],
        correta: 0,
        explicacao: "✅ Correto! Irrigar em excesso desperdiça água e prejudica as plantas. O ideal é irrigar apenas quando o solo está seco."
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let respostaSelecionada = null;

// Elementos do DOM
const perguntaTexto = document.getElementById('pergunta-texto');
const alternativasDiv = document.getElementById('alternativas');
const quizContainer = document.getElementById('pergunta-container');
const resultadoContainer = document.getElementById('resultado-container');
const resultadoTexto = document.getElementById('resultado-texto');
const perguntaAtualSpan = document.getElementById('pergunta-atual');
const totalPerguntasSpan = document.getElementById('total-perguntas');
const reiniciarBtn = document.getElementById('reiniciar-quiz');

// Inicializar quiz
function iniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    mostrarPergunta();
    quizContainer.style.display = 'block';
    resultadoContainer.style.display = 'none';
    totalPerguntasSpan.textContent = perguntas.length;
}

function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    perguntaTexto.textContent = pergunta.texto;
    perguntaAtualSpan.textContent = perguntaAtual + 1;
    
    // Limpar alternativas antigas
    alternativasDiv.innerHTML = '';
    respostaSelecionada = null;
    
    // Criar novas alternativas
    pergunta.alternativas.forEach((alt, index) => {
        const altDiv = document.createElement('div');
        altDiv.classList.add('alternativa');
        altDiv.textContent = alt;
        altDiv.dataset.index = index;
        altDiv.addEventListener('click', () => selecionarResposta(index, altDiv));
        alternativasDiv.appendChild(altDiv);
    });
    
    // Adicionar botão próximo se não existir
    if (!document.getElementById('btn-proximo')) {
        const btnProximo = document.createElement('button');
        btnProximo.textContent = 'Próxima ➡';
        btnProximo.id = 'btn-proximo';
        btnProximo.classList.add('btn-proximo');
        btnProximo.addEventListener('click', proximaPergunta);
        alternativasDiv.insertAdjacentElement('afterend', btnProximo);
    }
}

function selecionarResposta(index, elemento) {
    // Remover seleção de todas
    document.querySelectorAll('.alternativa').forEach(alt => {
        alt.classList.remove('selecionada');
    });
    elemento.classList.add('selecionada');
    respostaSelecionada = index;
}

function proximaPergunta() {
    if (respostaSelecionada === null) {
        alert('⚠️ Selecione uma resposta antes de continuar!');
        return;
    }
    
    // Verificar se acertou
    const pergunta = perguntas[perguntaAtual];
    if (respostaSelecionada === pergunta.correta) {
        pontuacao++;
        alert('✅ ' + pergunta.explicacao);
    } else {
        const alternativaCorreta = pergunta.alternativas[pergunta.correta];
        alert(`❌ Resposta errada!\n\nCorreta: ${alternativaCorreta}\n\n${pergunta.explicacao}`);
    }
    
    // Avançar ou finalizar
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    quizContainer.style.display = 'none';
    resultadoContainer.style.display = 'block';
    
    const percentual = (pontuacao / perguntas.length) * 100;
    let mensagem = `Você acertou ${pontuacao} de ${perguntas.length} perguntas (${percentual}%).\n\n`;
    
    if (percentual === 100) {
        mensagem += "🏆 Excelente! Você é um especialista em economia de água! 🌟";
    } else if (percentual >= 60) {
        mensagem += "🌱 Bom trabalho! Continue aprendendo e aplicando as dicas sustentáveis.";
    } else {
        mensagem += "💧 Que tal revisar as dicas do site e fazer o quiz novamente? A água é um recurso precioso!";
    }
    
    resultadoTexto.textContent = mensagem;
}

function reiniciarQuiz() {
    iniciarQuiz();
}

// Evento do botão reiniciar
reiniciarBtn.addEventListener('click', reiniciarQuiz);

// Iniciar o quiz quando a página carregar
document.addEventListener('DOMContentLoaded', iniciarQuiz);

// ========== MENU SUAVE (rolagem suave) ==========
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
