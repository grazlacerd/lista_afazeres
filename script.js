let produto = document.getElementById("produto");
let button = document.getElementById("add");
let ulLista = document.getElementById("ulLista");
let container = document.getElementById("container");
let limpar = document.getElementById("limpar");
let estoque = [];

button.addEventListener("click", function(){

    let valorProduto = produto.value.trim();

    if(valorProduto === ""){
        alert("Por favor, adicione um produto na lista!");

        } else if (estoque.includes(valorProduto)) {
            alert("Esse produto já está na lista!");

        } else {
            estoque.push(valorProduto);

            let lista = document.createElement("li");
            lista.textContent = valorProduto;
            lista.classList.add("lista");

            let box = document.createElement("input");
            box.classList.add("box");
            box.type = "checkbox";

            ulLista.appendChild(lista);
            lista.appendChild(box);

            produto.value = "";

            box.addEventListener("change", function() {
                if(box.checked) {
                lista.style.textDecoration = "line-through";
                lista.style.color = "gray";
                } else {
                    lista.style.textDecoration = "none";
                }
            });
    }
    limpar.addEventListener("click", function(){
    ulLista.innerHTML = "";
    estoque = [];
    });
    
});


