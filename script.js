let boxes=document.querySelectorAll(".box");

let reset=document.querySelector("#reset");

let new_game=document.querySelector("#new-btn");

let msg_container=document.querySelector(".msg-container")

let msg=document.querySelector("#msg");

let turn_X=true;
let count=0;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];





const disablesboxes=() =>{
    for(let box of boxes)
        box.disabled=true;
};


const showWinner= (winner) =>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disablesboxes();
};


const gameDraw= () =>{
    msg.innerText=`Game was a Draw.`;
    msg_container.classList.remove("hide");
    disablesboxes();
};


const checkWinner= ()=>{
    for( let pattern of winPatterns){
        let posVal0=boxes[pattern[0]].innerText;
        let posVal1=boxes[pattern[1]].innerText;
        let posVal2=boxes[pattern[2]].innerText;

        if(posVal0!=="" && posVal1!=="" && posVal2!=="")
        {
            if(posVal0===posVal1 && posVal1===posVal2)
            {
                showWinner(posVal0);
                return true;
            }
        }

    }
};








boxes.forEach((box) =>{
    box.addEventListener("click" , () =>{
        if(turn_X)
        {
            box.innerText="X";
            turn_X=false;
        }

        else{
            box.innerText="O";
            turn_X=true;
        }

        box.disabled=true;
        count++;

        let isWinner= checkWinner();

        if(count===9 && !isWinner)
        {
            gameDraw();
        }
    })
});




const enableboxes= () =>{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText = "";
    }
};

const resetGame= () =>{
    msg_container.classList.add("hide");
    count=0;
    turn_X=true;
    enableboxes();
};

new_game.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);







