document.addEventListener('DOMContentLoaded', function() {
    // Quando o DOM estiver carregado
    const form = document.getElementById('form-sorte');
    const input = document.getElementById('num-max');
    const resultado = document.getElementById('resultado');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o formulário de recarregar a página

        // Pegar o valor máximo digitado
        let numMax = parseInt(input.value);

        // Validar se é um número válido
        if (isNaN(numMax) || numMax <= 0) {
            resultado.innerText = "Digite um número válido!";
            return;
        }

        // Gerar número aleatório inteiro entre 1 e numMax
        let numeroSorteado = Math.floor(Math.random() * numMax) + 1;

        // Mostrar o resultado no span
        resultado.innerText = numeroSorteado;
        document.querySelector('.resultado-final').style.display = 'block';
    });
});