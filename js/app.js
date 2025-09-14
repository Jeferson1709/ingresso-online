function comprar() {

    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

// Desafio 1: Validar entrada de quantidade
 if (isNaN(qtd) || qtd <= 0) {
        alert('Por favor, insira uma quantidade válida.');
        return;
    }
    if (tipo.value == 'pista') {
        comprarPista(qtd);
    }else if (tipo.value == 'inferior') {
        comprarCadeiraInferior(qtd);
    } else{
        comprarCadeiraSuperior(qtd);
    }
}
  


function comprarPista(qtd) {
  
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert('Quantidade indisponível para tipo Pista.')
    } else {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra realizar com sucesso!');
    }
    
}
function comprarCadeiraInferior(qtd) {
  
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInferior) {
        alert('Quantidade indisponível para tipo Cadeira Inferior.')
    } else {
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra realizar com sucesso!');
    }
    
}
function comprarCadeiraSuperior(qtd) {

    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSuperior) {
        alert('Quantidade indisponível para tipo Cadeira Superior.')
    } else {
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra realizar com sucesso!');
    }


}
