async function carregarProdutos() {
    const conteiner = document.getElementById("produtos");
    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        conteiner.innerHTML = "";

        data.products.forEach(produto => {
            // 1. Formatação de Moeda para Real Brasileiro (R$)
            const precoFormatado = produto.price.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

                        const titulo = produto.title; 

            const card = `
            <div class="col mb-5">
                <div class="card h-100">
                    <img
                        class="card-img-top"
                        src="${produto.thumbnail}" 
                        alt="${titulo}"
                    />
                    <div class="card-body p-4">
                        <div class="text-center">
                            <h5 class="fw-bolder">${titulo}</h5>
                            <!-- Exibe o preço já formatado em Real -->
                            ${precoFormatado}
                        </div>
                    </div>
                    <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                        <div class="text-center">
                            <a class="btn btn-outline-dark mt-auto" href="item.html?id=${produto.id}">Ver mais</a>
                        </div>
                    </div>
                </div>
            </div>`;

            conteiner.innerHTML += card;
        });
    } catch (error) {
        console.error("Erro ao carregar os produtos:", error);
        conteiner.innerHTML = "<p>Erro ao carregar os produtos. Por favor, tente novamente mais tarde.</p>";
    }
}

carregarProdutos();