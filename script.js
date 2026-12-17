const campoCep = document.getElementById('campoCep');
const botaoBuscar = document.getElementById('btnBuscar');
const lousa = document.getElementById('rua');
const cidade = document.getElementById('cidade');
const estado = document.getElementById('estado');

botaoBuscar.addEventListener('click', async () => {

    const cep = campoCep.value;
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    lousa.innerText = dados.logradouro;
    cidade.innerText = dados.localidade;
    estado.innerText = dados.uf;
});