function checktrue() {
    let correctAnswer =["false","true","false","false","true"]

    for(let i = 1; i<= 5;i++){
        let selected =document.querySelector('input[name="q' + i + '"]:checked');
        if(!selected || selected.value !== correctAnswer[i-1]){
            document.querySelectorAll('input[type="radio"]').forEach(input => {input.checked = false;});
            document.getElementById("result").innerHTML ="טעות ! נסה שוב";

            return;
    }
}
document.getElementById("trueOrFalse").style.display = "none"
document.getElementById("house").style.display = "block"

}

function checkOrder() {

    let correct = [4, 3, 1, 2];

    let photos = document.querySelectorAll(".photo");

    let answers = [...photos].map(photo =>
        Number(photo.querySelector("input").value)
    );

    if (answers.every((answer, i) => answer === correct[i])) {
        document.getElementById("img").style.display = "none";

         document.getElementById("trueOrFalse").style.display = "block";
    } else {
        alert("לא נכון, נסה שוב!");
    }
}
function SecretSubmit(){
let code = document.getElementById("inp").value;

if (code === "87392"){
    document.getElementById("secret").style.display = "none"
    
    document.getElementById("winner").style.display = "block"
}
else if(code ===""){
     document.getElementById("message").innerHTML = "[error:_no_code_]"
}
else{
    document.getElementById("message").innerHTML = "[error:_wrong_code_]"
} 
}
function lisence(){
let lisence = document.getElementById("lisence").value;

if (lisence === "2024-10-23"){
   document.getElementById("personal").style.display = "none"
   document.getElementById("img").style.display = "block"
}
else if(lisence === ""){
    alert("!הכנס תאריך קודם")
} 
else{
    alert("תאריך שגוי")
}
}

function showTrash(){
    document.getElementById("desktop").style.display = "none"

    document.getElementById("trash").style.display = "block"
}
function showInstruction(){
    document.getElementById("desktop").style.display = "none"

    document.getElementById("instruction").style.display = "block"
}
function showPuzzle(){
    document.getElementById("desktop").style.display = "none"

    document.getElementById("puzzle").style.display = "block"
}
function showSecret(){
    document.getElementById("desktop").style.display = "none"

    document.getElementById("secret").style.display = "block"
}
function backT(){
    document.getElementById("desktop").style.display = "block"

    document.getElementById("trash").style.display = "none"

    document.getElementById("secretFile").style.display = "none"
}
function backI(){
    document.getElementById("desktop").style.display = "block"

    document.getElementById("instruction").style.display = "none"
}
function backP(){
    document.getElementById("desktop").style.display = "block"

    document.getElementById("puzzle").style.display = "none"
}
function backS(){
    document.getElementById("desktop").style.display = "block"

    document.getElementById("secret").style.display = "none"

    document.getElementById("message").innerHTML = "";
}
