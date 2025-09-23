screen = document.querySelector("#screen") //tela pra reprodução
feed = document.querySelector("#feedback") //tela pra reprodução
index = 0 // identificador do bloco de texto a ser inserido na tela
start = false // identificador de se o conteúdo foi iniciado
getItem = localStorage.getItem("index")// paremetro da função remind que verifica se o usário já havia começado os exercicios

//quantidade de oportunidade que o usuário possui para acertar cada exercicio
var chances = 3

//exercicios
quests = [
    `<form id="test_1" action="#">
                    <b>Em quais dispositivos podemos criar Playlists no Spotify?</b>
                    <div class="radio_box">
                        <span>
                            <input type="radio" id="test_1a" class="group_options" value="a" name="radio">
                            <label for="opcao1">Apenas no Computador</label>
                        </span>
                        <span>
                            <input type="radio" id="test_1c" class="group_options" value="b" name="radio">
                            <label for="opcao2">Apenas no Celular</label><br>
                        </span>
                        <span>
                            <input type="radio" id="test_1c" class="group_options" value="c" name="radio">
                            <label for="opcao3">Em ambos os dispositivos</label>
                        </span>
                    </div>
                    <input id="anws_1" class="submit" type="button" value="Enviar" onclick= anwser(this.id)>
                </form>`,


    `<form id="test_2" action="#">
                    <b class="title">Complete as lacunas para testar seus conhecimentos sobre o tema:</b>
                    <p> <b>1</b> - Para criar uma playlist pelo <b>Computador</b> nosso primeiro passo é clicar em 
                        <select class="slc_anws">
                            <option value="null"></option>
                            <option value="play">Playlist</option>
                            <option value="plus">"+"</option>
                            <option value="bibl">Biblioteca</option>
                        </select>.
                    </p>
                    <p><b>2</b> - Para criar uma playlist pelo <b>Celular</b> nosso primeiro passo é
                        <select class="slc_anws">
                            <option value="null"></option>
                            <option value="play">Playlist</option>
                            <option value="plus">"+"</option>
                            <option value="open">Abrir o app</option>
                        </select>.
                    </p>
                    <input id="anws_2" class="submit" type="button" value="Enviar" onclick=anwser(this.id)>
                </form>`,


    `<form id="test_3" action="#">
                    <b class="title">Qual ou quais das informações abaixo não fazem parte do passo a passo para criação de playlists pelo celular?</b>
                    <div class="checkboxes">
                        <span>
                            <input type="checkbox" class="checkbox" name="bibl" value="a"> Clicar em biblioteca.
                        </span>
                        <span>
                            <input type="checkbox" class="checkbox" name="" value="b"> Clicar em "+".
                        </span>
                        <span>
                            <input type="checkbox" class="checkbox"name="" value="c"> Clicar em Jam.
                        </span>
                        <input id="anws_3" class="submit" type="button" value="Enviar" onclick=anwser(this.id)>
                    </div>
                </form>`,

    `<div class="ending">
                    <b>É isso ai!</b>
                    <p>Agora você já sabe como criar suas playlists no Spotify.</p>
  
                    <b>Até a Proxima!</b>
                </div>`
]

// mensagem de erro e acerto
feedbacks = [
    `<div class=feedback> <p> Infelizmente a resposta esta incorreta.</p> <br> <button onclick=cleanForm()> Tente novamente </button></div>`,// 0
    `<div class=feedback> <p> Parabéns sua resposta esta correta! </p> <button onclick=insertQuests(++index)> continuar </button> </></div>`,// 1

    `<div class=feedback><p> A resposta correta é <br> Em ambos os dispositivos.</p> 
     <button onclick=insertQuests(++index)> continuar </button></div>`,// pergunta 1 // 2

    `<div class=feedback><p> A resposta correta é <br> Biblioteca e Abrir o app.</p><br><button onclick=insertQuests(++index)> continuar </button></div>`,// pergunta 2 // 3

    `<div class=feedback><p> A resposta correta é <br> Biblioteca e Jam.</p><br>
     <button onclick=insertQuests(++index)> continuar </button></div>`,// pergunta 3 // 4
]

//valida as respostas dadas pelo usuário e direciona para erros e acertos
function anwser(id) {

    if (feed.style.display == "flex") {

    } else {

        switch (id) {
            case "anws_1":
                form = document.getElementsByClassName("group_options")


                corr_1 = "c"
                let anws_1

                for (i = 0; i < form.length; i++) {
                    if (form[i].checked) {
                        anws_1 = form[i].value
                    }
                }

                if (anws_1 == corr_1) {
                    chances = 3

                    feed.style.display = "flex"
                    feed.innerHTML += feedbacks[1]

                } else {

                    if (chances > 1) {
                        chances--

                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[0]


                    } else {
                        chances = 3
                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[2]
                    }

                }

                break;

            case "anws_2":
                slc_anws = document.getElementsByClassName("slc_anws")

                let anws_2 = []
                let corr_2 = ["bibl", "open"]
                let count = 0

                for (i = 0; i < slc_anws.length; i++) {
                    anws_2.push(slc_anws[i].value)
                }

                for (i = 0; i < anws_2.length; i++) {
                    if (anws_2[i] == corr_2[i]) {
                        count++
                    }
                }

                if (count > 1) {
                    chances = 3
                    feed.style.display = "flex"
                    feed.innerHTML += feedbacks[1]
                } else {

                    if (chances > 1) {
                        chances--
                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[0]

                    } else {
                        chances = 3
                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[3]
                    }

                }

                break

            case "anws_3":
                check = document.getElementsByClassName("checkbox")

                anws_3 = []
                corr_3 = ["a", "c"]
                points = 0


                for (i = 0; i < check.length; i++) {
                    if (check[i].checked) {

                        anws_3.push(check[i].value)
                    }
                }

                for (i = 0; i < anws_3.length; i++) {
                    if (anws_3[i] == corr_3[i]) {
                        points++
                    }
                }


                if (points > 1) {
                    chances = 3
                    feed.style.display = "flex"
                    feed.innerHTML += feedbacks[1]
                } else {

                    if (chances > 1) {
                        chances--
                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[0]

                    } else {
                        chances = 3
                        feed.style.display = "flex"
                        feed.innerHTML += feedbacks[4]
                    }

                }

                break;
        }
    }

}

//insere os exercicios na tela
function insertQuests(index) {
    screen.innerHTML = ""
    feed.innerHTML = ""
    feed.style.display = "none"

    if (!start) {
        screen.innerHTML += quests[index]
        start = true
    }

    screen.innerHTML += quests[index]
    // }
}

// limpa o formulário e remove popups 
function cleanForm() {
    if (getItem != index) {
        localStorage.setItem("index", index)
    }

    form = document.querySelectorAll("input")
    select = document.querySelectorAll("select")

    feed.innerHTML = ""
    feed.style.display = "none"

    form.forEach(input => {
        if (input.type == "radio" || input.type == "checkbox") {
            input.checked = false
        }
    });

    select.forEach(input => {
        input.value = "null"
    })

}

//verifica se o usuário já havia começado os exercicios e volta de onde parou caso já tenha começado
function remind(getItem) {
    if (getItem) {
        screen.innerHTML = ""
        screen.innerHTML += quests[getItem]

        localStorage.removeItem("index")
    }
}

remind(getItem)