const queue = [];
const previouslyVisited = [];
let possibleMoves = [];
function getAllPossibleMoves(arrayOfOriginCoordinates){
    let originRow = arrayOfOriginCoordinates[0];
    let originCollumn = arrayOfOriginCoordinates[1];
    for(let i = originRow - 2; i <= originRow + 2; i++){
        if(i === originRow){
            continue;
        } else if(i === originRow - 2){
            possibleMoves.push([i, originCollumn - 1]);
            possibleMoves.push([i, originCollumn + 1]);
        } else if(i === originRow - 1){
            possibleMoves.push([i, originCollumn - 2]);
            possibleMoves.push([i, originCollumn + 2]);
        } else if(i === originRow + 1){
            possibleMoves.push([i, originCollumn - 2]);
            possibleMoves.push([i, originCollumn + 2]);
        } else if(i === originRow + 2){
            possibleMoves.push([i, originCollumn - 1]);
            possibleMoves.push([i, originCollumn + 1]);
        }
    }
}

function knightMoves(arrayOfOriginCoordinates, arrayOfDestinationCoordinates){
    getAllPossibleMoves(arrayOfOriginCoordinates);
    console.log(possibleMoves);
}
knightMoves([3,3],[0,0]);