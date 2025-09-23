screen = document.querySelector("#screen") //tela pra reprodução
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
                    <input id="awns_1" class="submit" type="button" value="Enviar" onclick= awnser(this.id)>
                </form>`,
                `<form id="test_2" action="#">
                    <b class="title">Complete as lacunas para testar seus conhecimentos sobre o tema:</b>
                    <p> <b>1</b> - Para criar uma playlist pelo <b>Computador</b> nosso primeiro passo é 
                        <select>
                            <option value="null"></option>
                            <option value="play">Playlist</option>
                            <option value="plus">"+"</option>
                            <option value="bibl">Biblioteca</option>
                        </select>.
                    </p>
                    <p><b>2</b> - Para criar uma playlist pelo <b>Celular</b> nosso primeiro passo é
                        <select>
                            <option value="null"></option>
                            <option value="play">Playlist</option>
                            <option value="plus">"+"</option>
                            <option value="open">Abrir o app</option>
                        </select>.
                    </p>
                    <input id="awns_2" class="submit" type="button" value="Enviar" onclick=awnser(this.id)>
                </form>`,
                `<form id="test_3" action="#">
                    <b class="title">Qual ou quais das informações abaixo não fazem parte do passo a passo para criação de playlists pelo celular?</b>
                    <div class="checkboxes">
                        <span>
                            <input type="checkbox" name="bibl" id="a"> Clicar em biblioteca.
                        </span>
                        <span>
                            <input type="checkbox" name="" id="b"> Clicar em "+".
                        </span>
                        <span>
                            <input type="checkbox" name="" id="c"> Clicar em Jam.
                        </span>
                        <input id="awns_3" class="submit" type="button" value="Enviar" onclick=awnser(this.id)>
                    </div>
                </form>`
]

feedbacks = [
    `<p> Infelizmente a resposta esta incorreta. </p>`,
    `<p> Parabéns sua resposta esta correta! </p>`,

    `<p> Parabéns sua resposta esta correta! <br> </p>`,
    `<p> A resposta correta é <br> Em ambos os dispositivos.</p>`,// pergunta 1
    `<p> A resposta correta é <br> Biblioteca e Abrir o app.</p>`,// pergunta 2
    `<p> A resposta correta é <br> Biblioteca e Jam.</p>`,// pergunta 3
]

function awnser(id){


    switch (id) {
        case "awns_1":
            form = document.getElementsByClassName("group_options")
            
            corr = "c"
            let awns 

            for (i=0; i < form.length; i++){
                if(form[i].checked){
                    awns = form[i].value
                }
            }

            console.log(awns)

            if(awns == corr){
                console.log("acertou")
                console.log("chances: ", chances)
            }else{

                if(chances != 0){
                    chances--
                    console.log("chances: ", chances)
                    console.log("errou")
                }else{
                    console.log("mostrar a certa")
                }

            }
            
            break;
    
        default:
            break;
    }

}

function insertQuests(id){
    screen.innerHTML = ""

    if (!start) {
        screen.innerHTML += quests[index]
        start = true
    } 
    
        screen.innerHTML += quests[index]
   
}

