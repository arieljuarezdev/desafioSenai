screen = document.querySelector("#screen") //tela pra reprodução
buttons = document.getElementsByClassName("np_btns") // botões de vai e volta
index = 0 // identificador do bloco de texto a ser inserido na tela
start = false // identificador de se o conteúdo foi iniciado


// arry de tags a serem inseridas no html
texts_mob = [
    `<div class="comp_1">
    <div class="texts">
    <b>Certo, vamos lá!</b>
    <p>Nosso primeiro passou será escolher um tema, você pode escolher sozinha(o) ou com amigos.</p>
    <p><b>Ex.:</b> Samba, MPB, trilhas sonoras Animes, etc.</p>
    <div class="btn" onclick=insertMob(start)>
    <b>Vamos lá!</b>
    </div>
    </div>
    <img src="../styles/assets/images/woman_dancing.jpg" alt="Black woman dancing">
    </div>`,

    `<div class="comp_2">
                    <div class="texts">
                        <b id="cel_0" onclick=changeImg(this.id)>No Celular ou Tablet:</b>
                        <ol>
                            <li id="cel_1" onclick=changeImg(this.id)>Abra o aplicativo Spotify.</li>
                            <li>Vá até o canto inferior direito</li>
                            <li id="cel_2" onclick=changeImg(this.id)>Toque no botão "+" para iniciar <br> a criação da playlist.</li>
                            <li>Selecione "Playlist": para começar.</li>
                            <li id="cel_3" onclick=changeImg(this.id)>Dê um nome para a sua playlist <br>e toque em "Criar".</li>
                            <li id="cel_4" onclick=changeImg(this.id)>Usando a opção "Adicionar músicas" e a barra de buscas, ou tocando nos
                                três pontinhos ao lado de músicas.</li>
                        </ol>
                    </div>
                    <div class="img_info">
                        <p>clique ou toque sobre as orientações para ver as imagens.</p>
                    </div>
                    <a class="finish" href="#" onclick=isComplete("mob")>
                        <b>Finalizar</b>
                    </a>
                </div>`

]

// função que imprime as informações de texts para o usuário
function insertMob(id) {

    console.log(id)

    if (!start) {
        screen.innerHTML += texts_mob[index]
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
        if (index == texts_mob.length - 1) {
            next.style.display = "none"
        }

        //insere as informações na tela após todas as validações
        screen.innerHTML += texts_mob[index]
    }
    // console.log(id)
    // console.log(index)
}


function changeImg(id) {
    img_info = document.querySelector(".img_info")

    img_info.innerHTML = "";

    if(id == "cel_0"){
        img_info.innerHTML += "<p> Passe o mouse sobre as orientações para ver as imagens. </p>"
    }else{
        img_info.innerHTML += `<img class="info" src="../styles/assets/images/${id}.jpeg">`
    }

    if(id == "cel_4"){
        finish = document.querySelector(".finish")
        finish.style.display = "flex"
    }else{
        finish.style.display = "none"

    }

}

//chama a função no primeiro carregamento da aplicação
insertMob(index)


