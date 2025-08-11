let boxs = document.getElementsByClassName("box")
let reset = document.getElementsByClassName("reset-btn")
let newbtn = document.getElementsByClassName("new-btn")
let msgContainer = document.getElementsByClassName("msgContainer")
let msg = document.getElementsByClassName("msg")

let btn0 = true

let winpatten = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

const resetGame = () =>{
    btn0 = true
    enable()
     msgContainer[0].classList.add("hide")
}

Array.from(boxs).forEach((box) => {
    box.addEventListener("click", () =>{
        console.log("box was clicked"); 
        if (btn0) {
            box.innerText = "0"
             box.classList.add("btn0")
            btn0 = false
        }
        else{
            box.innerText = "x"
             box.classList.add("btnX")
            btn0 = true
        }
        box.disabled = true

        checkWinner()
    })
});

const disabled = () =>{
    for (const box of boxs) {
        box.disabled = true
    }
}

const enable = () =>{
    for (const box of boxs) {
        box.disabled = false
        box.innerText = ""
    }
}

const checkWinner = () =>{
    for (let patten of winpatten) {
      let post1 = boxs[patten[0]].innerText
      let post2 = boxs[patten[1]].innerText
      let post3 = boxs[patten[2]].innerText

      if(post1 != "" && post2 != "" && post3 != ""){
        if (post1 === post2 && post2 === post3) {
            console.log("winner", post1);
            showWinner(post1)
        }
    }
    }
}

const showWinner = (winner) =>{
    msg[0].innerText = `congratulations, winner is ${winner}`
    msgContainer[0].classList.remove("hide")
    disabled()
}

newbtn[0].addEventListener("click", resetGame)
reset[0].addEventListener("click", resetGame)