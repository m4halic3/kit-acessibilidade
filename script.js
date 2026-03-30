/**
 * KIT DE ACESSIBILIDADE - SCRIPT BASE
 * Este arquivo centraliza as interações que tornam a interface utilizável
 * por pessoas com diferentes capacidades visuais e motoras.
 */

// 1. WIDGET EXTERNO: USERWAY
// FINALIDADE: Oferece uma suíte completa de ferramentas (leitura de tela, 
// parada de animações, dicionário) via IA. É uma camada extra de segurança 
// para conformidade com a WCAG (Diretrizes de Acessibilidade para Conteúdo Web).
(function(d){
    var s = d.createElement("script");
    s.setAttribute("data-account", "INSIRA_SEU_CÓDIGO_USERWAY_AQUI");
    s.setAttribute("src", "https://cdn.userway.org/widget.js");
    (d.body || d.head).appendChild(s);
})(document);


// 2. SÍNTESE DE VOZ (Web Speech API)
// FINALIDADE: Atende usuários com baixa visão ou neurodivergentes que preferem 
// o reforço sonoro. Transforma o 'alt' (texto alternativo) em áudio.
// IMPORTANTE: O atributo 'alt' deve ser descritivo para que esta função seja útil.
function lerDescricao(botao) {
    // Interrompe falas anteriores para evitar sobreposição de vozes
    window.speechSynthesis.cancel();
    
    // Busca a imagem que está no mesmo container do botão clicado
    const imagem = botao.parentElement.querySelector('img');
    const texto = imagem.alt;

    if (texto) {
        const utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; // Define a prosódia correta para o idioma
        window.speechSynthesis.speak(utterance);
    } else {
        console.warn("Aviso de Acessibilidade: Imagem sem atributo 'alt'.");
    }
}


// 3. CONTROLE DINÂMICO DE FONTE
// FINALIDADE: Atende pessoas com presbiopia (vista cansada) ou baixa visão.
// Diferente do zoom do navegador, este controle mantém o layout responsivo
// enquanto aumenta especificamente o conteúdo textual.
let fontSize = 16; 
function changeFontSize(amount) {
    fontSize += amount;
    
    // Define limites para evitar que o texto quebre o layout ou fique ilegível
    if (fontSize < 12) fontSize = 12;
    if (fontSize > 30) fontSize = 30;

    document.body.style.fontSize = fontSize + 'px';
    
    // Força a alteração em todos os elementos (garante que heranças de CSS não bloqueiem o redimensionamento)
    document.querySelectorAll('*').forEach(el => {
        el.style.fontSize = fontSize + 'px';
    });
}


// 4. MODO DE ALTO CONTRASTE
// FINALIDADE: Essencial para pessoas com sensibilidade à luz (fotofobia) ou 
// dificuldades em distinguir cores próximas. O contraste preto/branco ou preto/amarelo 
// reduz a fadiga ocular e destaca bordas de botões e links.
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
    
    // Dica para a turma: Poderíamos salvar essa escolha no localStorage 
    // para que a preferência do usuário persista entre as páginas.
}


// 5. FILTROS PARA DALTONISMO
// FINALIDADE: Ajuda usuários com Protanopia, Deuteranopia ou Tritanopia a 
// distinguir elementos que dependem apenas de cores (ex: gráficos ou alertas).
// O script aplica filtros CSS que simulam ou corrigem a percepção cromática.
const colorFilter = document.getElementById('color-filter');
if(colorFilter) {
    colorFilter.addEventListener('change', function() {
        const images = document.querySelectorAll('.filter-image');
        
        images.forEach(img => {
            // Remove as classes de filtro anteriores para não acumular efeitos
            img.className = 'filter-image'; 
            
            if (this.value !== 'default') {
                img.classList.add(this.value);
            }
        });
    });
}

/**
 * 6. PLUGIN VLIBRAS
 * Descrição: Ferramenta que traduz textos e áudios para Libras.
 * Objetivo: Promover a inclusão de pessoas surdas ou com deficiência auditiva. 
 * Muitas pessoas surdas têm a Libras como primeira língua e podem ter 
 * dificuldade na compreensão do português escrito.
 */
(function() {
    // Carrega o script principal do VLibras de forma assíncrona
    var s = document.createElement('script');
    s.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    s.onload = function() {
        // Inicializa o widget assim que o script terminar de carregar
        new window.VLibras.Widget('https://vlibras.gov.br/app');
    };
    document.head.appendChild(s);
})();