let  info = document.querySelector("#info")

info.addEventListener("click", domClick)

function domClick(){
    console.log("Tıklandı");
    this.style.color == "red" ? this.style.color= "black" : this.style.color="red";
}

let text = document.querySelector(`#text`)

text.addEventListener("dblclick", function text(){

    alert("text çift tıkladığında etkinleşir.");
})