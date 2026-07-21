const cells=document.querySelectorAll('.cell')
const titleHeader=document.querySelector('#titleHeader')
const xPlayerDisplay=document.querySelector('#xPlayerDisplay')
const oPlayerDisplay=document.querySelector('#oPlayerDisplay')
const restartBtn=document.querySelector('#restartBtn')

let player='X'
let isPauseGame=false
let isGameStart=false
let gameMode = 'pvp' 

const inputCells=['','','',
                 '','','',
                 '','',''
]
const winConditions=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
]
cells.forEach((cell,index)=>{
    cell.addEventListener('click', ()=>tapCell(cell,index))
})
function tapCell(cell,index){
    if (inputCells[index]=='' && !isPauseGame){
        isGameStart=true
        updateCell(cell,index)

        if (!checkWinner()){ 
            changePlayer()

            
            if(gameMode === 'ai'){
                randomPick()
            }
        }
    }
}
function updateCell(cell,index){
    cell.textContent=player
    inputCells[index]=player
    cell.style.color=(player=='X')?'#1892EA' :'#A737FF'
    
}
function changePlayer(){
    player=(player=='X')?'O':'X'
}
function randomPick(){
    if(gameMode !== 'ai') return

    isPauseGame=true
    setTimeout(() =>{
        let randomIndex
        do{
            randomIndex=Math.floor(Math.random()*inputCells.length)
        }while(inputCells[randomIndex] !='')

        updateCell(cells[randomIndex], randomIndex)

        if(!checkWinner()){
            changePlayer()
            isPauseGame=false 
            return
        }

        player=(player=='X')?'O':'X'
    },800)
}
function checkWinner(){
    for (const [a, b, c] of winConditions){
        
        if(inputCells[a]==player &&
           inputCells[b]==player &&
           inputCells[c]==player
        ){
            declareWinner([a, b, c])
            return true
        }
    }
    if(inputCells.every(cell => cell !='')){
        declareDraw()
        return true

    }
    return false
}
function declareDraw(){
    titleHeader.textContent='Draw!'
    isPauseGame=true
    restartBtn.style.visibility='visible'
}
function choosePlayer(selectedPlayer){
    if(!isGameStart){
        player=selectedPlayer
        if(player=='X'){
            xPlayerDisplay.classList.add('player-active')
            oPlayerDisplay.classList.remove('player-active')
        }
        else{
            xPlayerDisplay.classList.remove('player-active')
            oPlayerDisplay.classList.add('player-active')

        }
    }
}
function declareWinner(winningIndices){
    titleHeader.textContent=`${player} Wins`
    isPauseGame=true 
    winningIndices.forEach((index)=> 
        cells[index].style.background='#2A2343'
    )
    restartBtn.style.visibility='visible'
}
/*restartBtn.addEventListener('click', () =>{
    restartBtn.style.visibility='hidden'
    inputCells.fill('')
    cells.forEach(cell => {
        cell.textContent=''
        cell.style.background=''
        cell.style.color='white'
    })
    isPauseGame=false
    isGameStart=false
    titleHeader.textContent='Choose'
})*/
restartBtn.addEventListener('click', restartGame)
function setMode(mode){
    gameMode = mode

    document.querySelectorAll('.modeBtn').forEach(btn =>
        btn.classList.remove('active')
    )

    if(mode === 'pvp'){
        document.querySelectorAll('.modeBtn')[0].classList.add('active')
    } else {
        document.querySelectorAll('.modeBtn')[1].classList.add('active')
    }

    restartGame()
}
function restartGame(){
    restartBtn.style.visibility='hidden'
    inputCells.fill('')

    cells.forEach(cell => {
        cell.textContent=''
        cell.style.background=''
        cell.style.color='white'
    })

    isPauseGame=false
    isGameStart=false
    player='X'
    titleHeader.textContent='Choose'
}