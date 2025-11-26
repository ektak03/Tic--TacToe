let boxes = document.querySelectorAll('.box');
let reset = document.querySelector('.reset');
let turnContainer = document.querySelector('.turn-details');
let winModel = document.querySelector('.Model');
let winMassageContent=document.querySelector('.winmsgcontent');
let playagain = document.querySelector('.playagain');
const ding = new Audio('ding.mp3');
const gameover =new Audio('gameover.mp3');
const drawSound = new Audio('draw.mp3');
let turn = "x";
let isGameOver=false;
const changeTurn = () => {
    turn = turn === 'x' ? '0' : 'x';
};
const checkWin = () => {
    const win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < win.length; i++) {
        let indexes = win[i];
        if (
            boxes[indexes?.[0]].innerHTML === boxes[indexes?.[1]].innerHTML
                && boxes[indexes?.[1]].innerHTML === boxes[indexes?.[2]].innerHTML &&
                boxes[indexes?.[0]].innerHTML != ''
        ){
            let winner = boxes[indexes?.[0]].innerHTML;
            turnContainer.innerText=`${winner} Won`;
            isGameOver=true;
            gameover.play();
            winMassageContent.innerText=`Player ${winner} Won✨✨`;
            winModel.style.display='flex';
            playagain.addEventListener('click',resetFunction);
        }
}
};
for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener('click', (e) => {
        if ((e.target.innerHTML === ''&& !isGameOver)) {
            e.target.innerHTML = turn;
            changeTurn();
             turnContainer.innerText = `Turn for ${turn}`;
        ding.play();
        checkWin();
        checkForDraw();
        }
       
    });
} const resetFunction=()=>{
for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerHTML = '';
    }
    turn = 'x';
    isGameOver = false;
    turnContainer.innerText='Turn for x';
    winModel.style.display='none';


};
reset.addEventListener('click', () => {
    resetFunction();
 });
 const checkForDraw = ()=>{
    let anyBlocksEmpty=false;
    for(i=0;i<boxes.length;i++){
        if(boxes[i].innerHTML===''){
         anyBlocksEmpty=true;
         break;
        }
    }
    if(anyBlocksEmpty){
        return;
    }
    if(!anyBlocksEmpty && !isGameOver){
        drawSound.currentTime=0;
        drawSound.play();
        winMassageContent.innerText='its a Draw🤝';
        winModel.style.display='flex';
        playagain.removeEventListener('click', resetFunction); 
        playagain.addEventListener('click',resetFunction);
    }
 };