function buscarCarro() {
    fetch("http://10.92.199.53:3000/carros")
        .then((res) => res.json())
        .then((data) => {

            //Div onde os carros irão aparecer
            let divContainer = document.getElementById("carros")

            data.forEach(carro => {
                //Criando card
                let card = document.createElement("div")

                card.innerHTML = `
        <div class ="card">
            <img src="${carro.imagem}"/>
            <h1>${carro.nome}</h1>
            <p>${carro.preco}</p>
            <button class="comprar-btn">Compre Agora</button>
        </div>
        `

                divContainer.append(card)
            });
        })

}

buscarCarro()



function buscarMoto() {
    fetch("http://10.92.199.53:3000/motos")
        .then((res) => res.json())
        .then((data) => {

            //Div onde as motos irão aparecer
            let divContainer = document.getElementById("motos")

            data.forEach(moto => {
                //Criando card
                let card = document.createElement("div")

                card.innerHTML = `
        <div class="card">
            <img src="${moto.imagem}"/>
            <h1>${moto.nome}</h1>
            <p>${moto.preco}</p>
            <button class="comprar-btn">Compre Agora</button>
        </div>`

                divContainer.append(card)
            });
        })

}

buscarMoto()


function buscarVendedor() {
    fetch("http://10.92.199.53:3000/vendedores")
        .then((res) => res.json())
        .then((data) => {

            //Div onde os vendedores irão aparecer
            let divContainer = document.getElementById("vendedores")

            data.forEach(vendedor => {
                //Criando card
                let card = document.createElement("div")

                card.innerHTML = `
        <div >
            <img src="${vendedor.imagem}"/>
            <h1>${vendedor.nome}</h1>
        </div>`

                divContainer.append(card)
            });
        })

}

buscarVendedor()