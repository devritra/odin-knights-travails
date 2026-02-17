let queue = [];
let previouslyVisited = [];
let possibleMoves = [];

function checkElementInPreviouslyVisited(targetElement){
    const doesExist = previouslyVisited.some((element)=>{
        return JSON.stringify(targetElement) === JSON.stringify(element);
    })
    return doesExist;
}

function checkElementInPossibleMoves(targetElement){
    const doesExist = possibleMoves.some((element)=>{
        return JSON.stringify(targetElement) === JSON.stringify(element);
    })
    return doesExist;
}

function getAllPossibleMoves(arrayOfOriginCoordinates){
    let originRow = arrayOfOriginCoordinates[0];
    let originCollumn = arrayOfOriginCoordinates[1];
    possibleMoves = [];
    for(let i = originRow - 2; i <= originRow + 2; i++){
        if(i === originRow){
            continue;
        } else if(i === originRow - 2){
            negetiveVal = originCollumn - 1;
            positiveVal = originCollumn + 1;
            if(negetiveVal >= 0 && negetiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, negetiveVal])){
                    possibleMoves.push([i, negetiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
            }
            if(positiveVal >= 0 && positiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, positiveVal])){
                    possibleMoves.push([i, positiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;    
                }
            }
        } else if(i === originRow - 1){
            negetiveVal = originCollumn - 2;
            positiveVal = originCollumn + 2;
            if(negetiveVal >= 0 && negetiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, negetiveVal])){
                    possibleMoves.push([i, negetiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
            }
            if(positiveVal >= 0 && positiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, positiveVal])){
                    possibleMoves.push([i, positiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
                
            }
        } else if(i === originRow + 1){
            negetiveVal = originCollumn - 2;
            positiveVal = originCollumn + 2;
            if(negetiveVal >= 0 && negetiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, negetiveVal])){
                    possibleMoves.push([i, negetiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
            }
            if(positiveVal >= 0 && positiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, positiveVal])){
                    possibleMoves.push([i, positiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
                
            }
        } else if(i === originRow + 2){
            negetiveVal = originCollumn - 1;
            positiveVal = originCollumn + 1;
            if(negetiveVal >= 0 && negetiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, negetiveVal])){
                    possibleMoves.push([i, negetiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
            }
            if(positiveVal >= 0 && positiveVal <= 7){
                if(!checkElementInPreviouslyVisited([i, positiveVal])){
                    possibleMoves.push([i, positiveVal]);
                    possibleMoves[possibleMoves.length - 1].previousNode = arrayOfOriginCoordinates;
                }
                
            }
        }
    }
}

function knightMoves(arrayOfOriginCoordinates, arrayOfDestinationCoordinates){
    queue.push(arrayOfOriginCoordinates);
    previouslyVisited.push(arrayOfOriginCoordinates);
    mainLoop:
    while(queue.length !== 0){
        let copyOfQueue = [...queue];
        for(let i = 0; i < copyOfQueue.length; i++){
            getAllPossibleMoves(copyOfQueue[i]);
            if(checkElementInPossibleMoves(arrayOfDestinationCoordinates)){
                break mainLoop;
            } else{
                previouslyVisited = previouslyVisited.concat(possibleMoves);
            }
            queue = queue.concat(possibleMoves);
            queue.shift();
        }
    }
    
    
    
    
    console.log(possibleMoves);
    console.log(queue);
    console.log(previouslyVisited);
}
knightMoves([3,3],[7,7]);