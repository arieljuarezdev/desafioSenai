screen = document.querySelector("#screen") //tela pra reprodução
feed = document.querySelector("#feedback") //tela pra reprodução

index = 0 // identificador do bloco de texto a ser inserido na tela
start = false // identificador de se o conteúdo foi iniciado

var chances = 3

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
                </form>`
]

feedbacks = [
    `<p> Infelizmente a resposta esta incorreta.</p> <br> <button onclick=cleanForm()> Tente novamente </button>`,// 0
    `<p> Parabéns sua resposta esta correta! </p> <button style="color: aqua" onclick=insertQuests(++index)> continuar </>`,// 1

    `<p> A resposta correta é <br> Em ambos os dispositivos.</p> 
        <button style="color: aqua" onclick=insertQuests(++index)> continuar </button> `,// pergunta 1 // 2

    `<p> A resposta correta é <br> Biblioteca e Abrir o app.</p><br>
        <button style="color: aqua" onclick=insertQuests(++index)> continuar </button>`,// pergunta 2 // 3

    `<p> A resposta correta é <br> Biblioteca e Jam.</p><br>
        <button style="color: aqua" onclick=insertQuests(++index)> continuar </button>`,// pergunta 3 // 4
]

function anwser(id) {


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
                console.log("acertou")
                console.log("chances: ", chances)
                feed.innerHTML += feedbacks[1]
            } else {

                if (chances > 1) {
                    chances--
                    console.log("chances: ", chances)
                    console.log("errou")

                    feed.innerHTML += feedbacks[0]


                } else {
                    chances = 3
                    feed.innerHTML += feedbacks[2]
                    console.log("mostrar a certa")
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
                console.log(slc_anws[i].value)
            }

            for (i = 0; i < anws_2.length; i++) {
                console.log(anws_2[i], corr_2[i])
                if (anws_2[i] == corr_2[i]) {
                    count++
                }
            }

            console.log(count)

            if (count > 1) {
                chances = 3
                console.log("acertou")
                feed.innerHTML += feedbacks[1]
            } else {

                if (chances > 1) {
                    chances--
                    feed.innerHTML += feedbacks[0]
                    console.log("errou")

                } else {
                    chances = 3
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
                console.log(check[i])
                if (check[i].checked) {
                    console.log(check[i].value)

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
                console.log("acertou")
                feed.innerHTML += feedbacks[1]
            } else {

                if (chances > 1) {
                    chances--
                    feed.innerHTML += feedbacks[0]
                    console.log("errou")

                } else {
                    chances = 3
                    feed.innerHTML += feedbacks[4]
                }

            }

            break;
    }

}

function insertQuests(index) {
    screen.innerHTML = ""
    feed.innerHTML = ""

    if (!start) {
        screen.innerHTML += quests[index]
        start = true
    }

    screen.innerHTML += quests[index]

}

function cleanForm() {
    form = document.querySelectorAll("input")
    select = document.querySelectorAll("select")

    form.forEach(input => {
        if(input.type == "radio" || input.type == "checkbox"){
            console.log("limpei EAI!!!!")
            input.checked = false
        }
    });

    select.forEach(input => {
        console.log(input)
        input.value = "null"
    })

    console.log(form)
}
