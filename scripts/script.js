screen = document.querySelector("#screen")
buttons = document.getElementsByClassName("np_btns")
index = 0
start = false

var texts = [`<div class="scr_1">
                    <p>Como criar uma</p>
                    <b>Playlist Temática no</b>
                    <img src="../styles/assets/images/spotify-logo-2.png" alt="spotify logo" srcset="">
                    <div class="button_c" onclick=insertTexts()>
                        <h2>Começar!</h2>
                    </div>
                    <p class="subs">clique em começar.</p>
                </div>`,

    `<div class="scr_2">
                    <div class="infos">
                        <span>
                            <b>Bem vinda(o)!</b>
                            <p>Nesse conteúdo você encontrará o passo a passo perfeito pra criar sua<b> Playlist Temática</b>, Vamos lá? </p>
                        </span>
                        <img src="../styles/assets/images/woman_headphone.jpg" alt="black woman with headphone">
                    </div>
                    <div class="subs">Clique nas setas para avançar ou voltar no conteúdo.</div>
                </div>`,
                `<div class="scr_3">
                    <b>Selecione o dispositivo por onde começará a sua Jornada:</b>
                    <div class="b_box">
                        <a href="../pages/mob_content.html" class="device">
                            <span class="material-symbols-outlined">
                                mobile_hand
                            </span>
                            <p>Celular/Tablet</p>
                        </a>    
                        <a href="../pages/comp_content.html" class="device" id="comp" onclick=insertMob(this.id)>
                            <span class="material-symbols-outlined">
                                computer
                            </span>
                            <p>Computador</p>
                        </a>
                    </div>

                </div>`
]

function insertTexts(id) {

    if (!start) {
        screen.innerHTML += texts[index]
        start = true
    } else {
        screen.innerHTML = ""

        if (id == "previous") {
            index--
        } else {
            index++
        }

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
        if (index == texts.length-1) {
            next.style.display = "none"
        }

        screen.innerHTML += texts[index]
    }
}

function deviceDetect() {

    if (window.matchMedia("(orientation: portrait)").matches) {
        console.log("Celular em modo retrato 📱");
        // alert("por gentileza, vire o dispositivo para melhor aproveitamente do conteúdo")
        main = document.querySelector("main")

        main.innerHTML = ""
        main.innerHTML += `<div id=port> 
            <span class="material-symbols-outlined"> mobile_rotate</span>
            <b class="mobile">Atenção!</b>
            <p> <b>Vire o dispositivo e recarregue a  página</b> para melhor aproveitamento. </p>
       </div>`

        console.log(main)

      } else {
        console.log("Celular em modo paisagem 📱↔️");
      }
}
// deviceDetect()
insertTexts(index)


if (window.matchMedia("(orientation: portrait)").matches) {
    console.log("Celular em modo retrato 📱");
  } else {
    console.log("Celular em modo paisagem 📱↔️");
  }