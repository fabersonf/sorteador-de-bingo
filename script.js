// Array para armazenar os números que já foram sorteados.
// Usaremos o método push() para adicionar novos números aqui.
/** @type {number[]} */
let numerosSorteados = [];

/** @type {number[]} */
let todosNumerosPossiveis = [];

// Referências aos elementos do DOM
/** @type {HTMLInputElement} */
const minimoInput = /** @type {HTMLInputElement} */ (document.getElementById('minimo'));
/** @type {HTMLInputElement} */
const maximoInput = /** @type {HTMLInputElement} */ (document.getElementById('maximo'));
/** @type {HTMLButtonElement} */
const sortearBtn = /** @type {HTMLButtonElement} */ (document.getElementById('sortearBtn'));
/** @type {HTMLButtonElement} */
const resetBtn = /** @type {HTMLButtonElement} */ (document.getElementById('resetBtn'));
/** @type {HTMLElement} */
const ultimoSorteadoEl = /** @type {HTMLElement} */ (document.getElementById('ultimoSorteado'));
/** @type {HTMLElement} */
const historicoEl = /** @type {HTMLElement} */ (document.getElementById('historico'));
/** @type {HTMLElement} */
const msgErroEl = /** @type {HTMLElement} */ (document.getElementById('msgErro'));

// --- Funções Auxiliares ---

/**
 * Gera um número inteiro aleatório dentro de um intervalo inclusivo.
 * Utiliza Math.random() e Math.floor().
 * @param {number} min - Limite inferior (inclusivo).
 * @param {number} max - Limite superior (inclusivo).
 * @returns {number} Número aleatório gerado.
 */
function gerarNumeroAleatorio(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  // Math.random() * (max - min + 1) -> Intervalo de números possíveis
  // + min -> Desloca para o intervalo correto
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Inicializa a lista de todos os números possíveis dentro do intervalo atual.
 * Mantém um array para saber quando todos os números foram sorteados.
 * Não realiza sorteio; apenas prepara o estado global.
 * @returns {void}
 */
function inicializarTodosNumeros() {
  const min = parseInt(minimoInput.value);
  const max = parseInt(maximoInput.value);

  // Cria um array de números de min a max usando Array.from() e map()
  todosNumerosPossiveis = Array.from({ length: max - min + 1 }, (_, index) => {
    // Usa map() para transformar o índice no número real do intervalo.
    return index + min;
  });
}

/**
 * Atualiza a exibição dos números sorteados na tela.
 * Ordena os números e renderiza elementos <span> estilizados como "bolinhas".
 * @returns {void}
 */
function atualizarHistorico() {
  // 1. Cria uma cópia e usa sort() para ordenar os números
  const historicoOrdenado = [...numerosSorteados].sort((a, b) => a - b);

  // 2. Usa map() para criar elementos HTML para cada número
  const elementosNumeros = historicoOrdenado.map(
    (num) => `<span class="numero-bolinha">${num}</span>`
  );

  // 3. Atualiza o DOM
  if (elementosNumeros.length > 0) {
    historicoEl.innerHTML = `<div class="numeros-sorteados">${elementosNumeros.join('')}</div>`;
  } else {
    historicoEl.innerHTML = '<p>Nenhum número sorteado ainda.</p>';
  }
}

// --- Lógica Principal ---

/**
 * Realiza um sorteio de número dentro do intervalo informado sem repetir valores.
 * Valida o input, atualiza o histórico e exibe o último sorteado.
 * Desabilita o botão quando todos os números do intervalo forem sorteados.
 * @returns {void}
 */
function sortearNumero() {
  // 1. Obter e validar entradas de intervalo
  const min = parseInt(minimoInput.value);
  const max = parseInt(maximoInput.value);

  // Limpa a mensagem de erro
  msgErroEl.textContent = '';

  if (isNaN(min) || isNaN(max) || min < 1 || max < 1 || min > max) {
    msgErroEl.textContent =
      'Erro: Os valores Mínimo e Máximo devem ser números válidos, maiores que zero, e Mínimo deve ser menor ou igual a Máximo.';
    return;
  }

  inicializarTodosNumeros(); // Garante que a lista de possíveis está atualizada

  // 2. Verificar se todos os números já foram sorteados
  if (numerosSorteados.length >= todosNumerosPossiveis.length) {
    ultimoSorteadoEl.textContent = 'FIM!';
    msgErroEl.textContent =
      'Todos os números possíveis foram sorteados no intervalo de ' + min + ' a ' + max + '.';
    sortearBtn.disabled = true; // Desabilita o botão
    return;
  }

  // 3. Sorteio sem repetição usando includes()
  let novoNumero;
  // O loop garante que um número novo seja gerado.
  do {
    novoNumero = gerarNumeroAleatorio(min, max);
    // includes() verifica se o número já está no array de sorteados
  } while (numerosSorteados.includes(novoNumero));

  // 4. Armazenar o novo número
  // push() adiciona o número no array de sorteados
  numerosSorteados.push(novoNumero);

  // 5. Atualizar a interface
  ultimoSorteadoEl.textContent = String(novoNumero);
  atualizarHistorico();
}

/**
 * Reseta o simulador para o estado inicial.
 * Limpa arrays, mensagens e reativa o botão de sorteio.
 * Também define valores padrão de intervalo.
 * @returns {void}
 */
function reiniciarSimulador() {
  numerosSorteados = [];
  todosNumerosPossiveis = [];
  ultimoSorteadoEl.textContent = '--';
  historicoEl.innerHTML = '<p>Nenhum número sorteado ainda.</p>';
  msgErroEl.textContent = '';
  sortearBtn.disabled = false;

  // Define valores padrão se for o caso
  minimoInput.value = '1';
  maximoInput.value = '75';
}

// --- Event Listeners ---

/**
 * Inicia um sorteio ao clicar no botão "Sortear".
 * @listens click
 */
sortearBtn.addEventListener('click', sortearNumero);

/**
 * Reinicia o simulador ao clicar no botão "Resetar".
 * @listens click
 */
resetBtn.addEventListener('click', reiniciarSimulador);

// Inicialização
reiniciarSimulador();
