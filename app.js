boxes=document.querySelectorAll(".box");
resetbtn=document.getElementById("resetbtn");

let turnO = true;
const arr=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6]
]

resetbtn.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.innerText="";
        box.disabled=false;

    });

});

function checkWinner(){
    for(let pattern of arr){
        const pos1=boxes[pattern[0]].innerText;
        const pos2=boxes[pattern[1]].innerText;
        const pos3=boxes[pattern[2]].innerText;
        if(pos1!=="" && pos2!=="" && pos3!==""){
            if(pos1===pos2 && pos2===pos3){
                alert(`${pos1} is the winner`);
                boxes.forEach((box) => box.disabled=true);
            }
        }
    }
    let draw=true;
    boxes.forEach((box)=> {
        if(box.innerText ===""){
            draw=false;
        }
    });
    if(draw){
            alert("Game is a Draw");
    }
    
}



boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();

    });
});

