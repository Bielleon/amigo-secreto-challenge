// Array global para armazenar os nomes dos amigos
let amigos = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    // Capturar o valor do campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nomeAmigo = inputAmigo.value.trim();
    
    // Validar se o campo não está vazio
    if (nomeAmigo === '' || nomeAmigo.length === 0) {
        alert('Por favor, insira um nome.');
        inputAmigo.focus();
        return;
    }
    
    // Adicionar o nome ao array de amigos
    amigos.push(nomeAmigo);
    
    // Limpar o campo de entrada
    inputAmigo.value = '';
    inputAmigo.focus();
    
    // Atualizar a lista visual
    atualizarListaAmigos();
}

// Função para atualizar a lista visual de amigos
function atualizarListaAmigos() {
    // Obter o elemento da lista
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpar a lista existente
    listaAmigos.innerHTML = '';
    
    // Percorrer o array de amigos e criar elementos <li>
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        listaAmigos.appendChild(li);
    }
}

// Função para sortear um amigo aleatoriamente
function sortearAmigo() {
    // Verificar se há amigos disponíveis
    if (amigos.length === 0) {
        alert('Adicione pelo menos um amigo antes de sortear!');
        document.getElementById('amigo').focus();
        return;
    }
    
    // Gerar um índice aleatório
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obter o nome sorteado
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar o resultado
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>🎉 O amigo secreto sorteado é: <strong>${amigoSorteado}</strong>! 🎉</li>`;
}

// Permitir adicionar amigo pressionando Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputAmigo = document.getElementById('amigo');
    if (inputAmigo) {
        inputAmigo.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                adicionarAmigo();
            }
        });
        
        // Focar no campo de entrada quando a página carregar
        inputAmigo.focus();
    }
});