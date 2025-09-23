
let arr = []

function isComplete(x) {
    let setInfo
    getInfo = JSON.parse(localStorage.getItem("course"))


    if (getInfo == null) {
        arr.push(x)


        console.log("get: ", getInfo)
        console.log(arr)
        setInfo = localStorage.setItem("course", JSON.stringify(arr))

        if (x == "comp") {
            window.location.assign("../pages/mob_content.html")
        } else {
            window.location.assign("../pages/comp_content.html")
        }


    }
    else {
        console.log(getInfo)
        console.log(arr.length)
        localStorage.removeItem("course");
        window.location.assign("../pages/test.html")

    }

}
