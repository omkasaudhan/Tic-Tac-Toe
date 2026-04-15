let bt = document.querySelectorAll(".btn");
let reset = document.querySelector("#reset");
let newbtn = document.querySelector("#newgame");
let container = document.querySelector(".win");
let message = document.querySelector("#msg");

let turn = true;

const winpattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame = () =>{
    turn =true;
    container.classList.add("hide");
    for(let item of bt){
        item.innerText="";
        item.disabled=false;
    }
};
const newGame =() =>{
    turn=true;
    container.classList.add("hide");
    for(let item of bt){
        item.innerText="";
        item.disabled=false;
    }

};
reset.addEventListener("click",resetGame);
newbtn.addEventListener("click",newGame);
bt.forEach((btn) => {
    btn.addEventListener("click", () => {
        // console.log("button was clicked!");
        if(turn){
            btn.innerText="X";
            turn=false;
        }
        else{
            btn.innerText="O";
            turn=true;
        }
        btn.disabled=true;
        checkwinner();
    });
});
const showwinner =(winne)=>{
    message.innerText = `Congratulations the Winner is ${winne} !`;
    container.classList.remove("hide");
}
const checkwinner =()=> {
        for(let pattern of winpattern){
            // console.log(bt[pattern[0]],bt[pattern[1]],bt[pattern[2]]);
            // console.log(bt[pattern[0]].innerText,bt[pattern[1]].innerText,bt[pattern[2]].innerText);
            let pos1 = bt[pattern[0]].innerText;
            let pos2 = bt[pattern[1]].innerText;
            let pos3 = bt[pattern[2]].innerText;
            if(pos1!="" && pos2!="" && pos3!=""){
                if(pos1==pos2 && pos2==pos3){
                    // console.log("Winner!");
                    showwinner(pos1);
                }
            }
        }
};
