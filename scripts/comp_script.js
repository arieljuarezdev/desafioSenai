screen = document.querySelector("#screen") //tela pra reprodução
buttons = document.getElementsByClassName("np_btns") // botões de vai e volta
index = 0 // identificador do bloco de texto a ser inserido na tela
start = false // identificador de se o conteúdo foi iniciado

var texts_comp = [
    `<div class="comp_1">
    <div class="texts">
    <b>Vamos ver como fazer nesse dispositivo!</b>
    <p>Nosso primeiro passou será escolher um tema, você pode escolher sozinha(o) ou com amigos.</p>
    <p><b>Ex.:</b> Pagode, RAP, trilhas sonoras de filmes, etc.</p>
    <div class="btn" onclick=insertComp(start)>
    <b>Vamos lá!</b>
    </div>
    </div>
    <img src="../styles/assets/images/dancing_man.jpg" alt="Black man dancing">
    </div>`,

    `<div class="comp_2">
                    <div class="texts_comp">
                        <b id="cel_0" onclick=changeImg(this.id)>No Computador:</b>
                        <ol>
                            <li id="comp_1" onclick=changeImg(this.id)>Acesse Sua Biblioteca Coleção.</li>
                            <li id="comp_2" onclick=changeImg(this.id)>Clique no botão "+" para iniciar <br> a criação da playlist.</li>
                            <li id="comp_3">Selecione "Playlist" para começar.</li>
                            <li id="comp_4" onclick=changeImg(this.id)>Dê um nome para a sua playlist.</li>
                            <li id="comp_5" onclick=changeImg(this.id)>Clique com o botão direito no que você quer adicionar ou clique 3 pontos na horizontal ao lado do conteúdo.
                            Clique em Adicionar à playlist..</li>
                        </ol>
                    </div>
                    <div class="img_info_comp">
                        <p>clique ou toque sobre as orientações para ver as imagens.</p>
                    </div>
                    <a class="finish" href="#" onclick=isComplete("comp")>
                        <b>Finalizar</b>
                    </a>
                </div>`
]


// função que imprime as informações de texts para o usuário
function insertComp(id) {

    console.log(id)

    if (!start) {
        screen.innerHTML += texts_comp[index]
        start = true
    } else {
        // limpar a tela para a proxima informaçãl do array
        screen.innerHTML = ""

        //controla voltar e avançar
        if (id == "previous") {
            index--
        } else {
            index++
        }

        // controla o display dos botões fazendo com que apareçam ou não
        if (index != 0) {
            i = 0
            for (i; i < buttons.length; i++) {
                buttons[i].style.display = "block"
            }

        } else {
            for (i = 0; i < buttons.length; i++) {
                buttons[i].style.display = "none"
            }

        }
        if (index == texts_comp.length - 1) {
            next.style.display = "none"
        }

        //insere as informações na tela após todas as validações
        screen.innerHTML += texts_comp[index]
    }
    // console.log(id)
    // console.log(index)
}

function changeImg(id) {
    img_info = document.querySelector(".img_info_comp")

    img_info.innerHTML = "";

    if(id == "cel_0"){
        img_info.innerHTML += "<p> Passe o mouse sobre as orientações para ver as imagens. </p>"
    }else{
        img_info.innerHTML += `<img class="info" src="../styles/assets/images/${id}.png">`
    }

    if(id == "comp_5"){
        finish = document.querySelector(".finish")
        finish.style.display = "flex"
    }else{
        finish.style.display = "none"

    }

}
insertComp(index)
