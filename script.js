let points=0;
let score=document.querySelector("#scoreboard");
const shapes=[
[
    [0,1,0],
    [0,1,0],
    [0,1,0],
    [0,1,0],
],
[
    [1,1,1],
    [0,1,0],
    [0,0,0],
],
[
    [1,1],
    [1,1],
],
[
    [0,1,1],
    [1,1,0],
    [0,0,0],
],
[
    [0,1,0],
    [0,1,0],
    [0,1,1],
],
[
    [0,1,0],
    [0,1,0],
    [1,1,0],
],
[
    [1,1,0],
    [0,1,1],
    [0,0,0],
]
]
const colors=[
    "#FFFFFF",
    "#00FFFF",
"rgb(0, 221, 255)",
    "#800080",
"#ff5e00",
    "#FF0000",
"rgb(0, 255, 51)",
"rgb(255, 0, 212)",
]
const row=20;
const column=10;
let canvas=document.querySelector("#board");
let ctx=canvas.getContext("2d");
ctx.scale(30,30);
let selector=generateShape();
console.log(selector);
function generateShape(){
 let num=Math.floor(Math.random()*7);
 let shape=shapes[num];
 let colorIndex=num+1;
 let x=4;
 let y=0;
 return{shape,x,y,colorIndex,num};
}
setInterval(moveDown,500);
function renderShape(){
    let piece=selector.shape;
    for(let i=0;i<piece.length;i++){
        for(let j=0;j<piece[i].length;j++){
            if(piece[i][j]==1){
                ctx.fillStyle=colors[selector.colorIndex];
                ctx.fillRect(selector.x+j,selector.y+i,1,1);
            }
        }
    }
}
let grid=generateGrid();
renderGrid();
function generateGrid(){
    let grid=[];
    for(let i=0;i<row;i++){
        grid.push([]);
        for(let j=0;j<column;j++){
            grid[i].push(0);
        }
    }
    return grid;
}
function renderGrid(){
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[i].length;j++){
            ctx.fillStyle=colors[grid[i][j]];
            ctx.fillRect(j,i,1,1);
        }
    }
    renderShape();
}
function collision(x,y){
    let piece=selector.shape;
    for(let i=0;i<piece.length;i++){
        for(let j=0;j<piece[i].length;j++){
            if(piece[i][j]==1){
                if(x+j>=0&&x+j<column&&y+i>=0&&y+i<row){
                    if(grid[y+i][x+j]>0)
                        return true;
                }
                else{
                    return true;
                }
            }
        }
    }
    return false;
}
document.addEventListener("keydown",function(e){
    console.log(e);
    let key=e.code;
    if(key=="ArrowUp"){
      rotation();
    }
    else if(key=="ArrowDown"){
        moveDown();
    }
    else if(key=="ArrowLeft"){
        moveLeft();
    }
    else if(key=="ArrowRight"){
        moveRight();
    }
})
function moveDown(){
    if(!collision(selector.x,selector.y+1)){
        selector.y+=1;
    }
    else{
        points+=10;
        score.textContent="Score: "+points;
        for(let i=0;i<selector.shape.length;i++){
            for(let j=0;j<selector.shape[i].length;j++){
                if(selector.shape[i][j]==1){
                    let p=selector.x+j;
                    let q=selector.y+i;
                    grid[q][p]=selector.colorIndex;
                }
            }
        }
        if(selector.y==0){
            alert("Game Over Score: "+points);
            points=0;
            score.textContent="Score: "+points;
            grid=generateGrid();
        }
        selector=generateShape();
    }
    renderGrid();
}
function rotation() {
    let oldShape = selector.shape;
    let newShape = [];

    // Transpose and reverse rows to rotate
    for (let i = 0; i < oldShape[0].length; i++) {
        newShape[i] = [];
        for (let j = oldShape.length - 1; j >= 0; j--) {
            newShape[i].push(oldShape[j][i]);
        }
    }

    // Apply new rotated shape
    selector.shape = newShape;

    ctx.clearRect(0, 0, column, row);
    renderGrid();
}

function moveLeft(){
    if(!collision(selector.x-1,selector.y)){
    selector.x-=1;
    }
      ctx.clearRect(0, 0, column, row);
     renderGrid();
}
function moveRight(){
    if(!collision(selector.x+1,selector.y)){
    selector.x+=1;
    }
      ctx.clearRect(0, 0, column, row);
     renderGrid();
}
