const cliente = {
    nome: "Gustavo",
    Cpf: "00028922",
    saldo: 900
}

const produtos = [
    {
        nome: "Notebook",
        preco: 3000
    },
    {
        nome: "Smartphone",
        preco: 2000
    },
    {
        nome: "Tablet",
        preco: 1500
    },

    {
        nome: "Monitor",
        preco: 800
    }
];
let produtocliente = "pessoa";

for(let indice = 0; indice < produtos.length; indice++){
    let nomeproduto = produtos[indice].nome;
    let precoproduto = produtos[indice].preco;

    if(produtocliente === nomeproduto){
        console.log(nomeproduto + "Esta em estoque");

        if(cliente.saldo >= precoproduto){
            console.log("Compra realizada com sucesso");
        }
        else{
            console.log("Saldo insuficiente");
        }
    }
    else{
        console.log("Produto nao esta em estoque");
    }
}