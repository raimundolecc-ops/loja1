function pegarid() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    return id;
}

async function carregarItem() {
    const id = pegarid();
    console.log("ID do produto:", id);

    if(!id) {
        document.body.innerHTML = "<h1>Produto não encontrado</h1>";
    };
    try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const produto = await response.json();

        // Formatação de Moeda
        const precoFormatado = produto.price.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        // prencher os dados do produto na página
        document.querySelector('.card-img-top').src = produto.thumbnail;
        document.querySelector(".display-5").textContent = produto.title;
        document.querySelector('.lead').textContent = produto.description;
        document.querySelector('.fs-5').innerText = precoFormatado;
document.querySelector(".small").innerText = `SKU: ${produto.id}`; 

    }
    catch (error) {
        console.error("Erro ao carregar o produto:", error);
        document.body.innerHTML = "<h1>Erro ao carregar o produto. Por favor, tente novamente mais tarde.</h1>";
    }
}
carregarItem();