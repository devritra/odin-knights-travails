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

function deletePreviousNodeFromNodes(nodeArray){
    for(let i = 0; i < nodeArray.length; i++){
        delete nodeArray[i].previousNode;
    }
    return nodeArray;
}

function getAllPossibleMoves(arrayOfOriginCoordinates){
    let originRow = arrayOfOriginCoordinates[0];
    let originCollumn = arrayOfOriginCoordinates[1];
    possibleMoves = [];
    for(let i = originRow - 2; i <= originRow + 2; i++){
        if(i < 0 || i > 7){
            continue;
        }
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
    let goalFound = false;
    let goalNode;
    let shortestPathToTheGoal = [];
    queue.push(arrayOfOriginCoordinates);
    previouslyVisited.push(arrayOfOriginCoordinates);
    mainLoop:
    while(queue.length !== 0){
        let copyOfQueue = [...queue];
        for(let i = 0; i < copyOfQueue.length; i++){
            getAllPossibleMoves(copyOfQueue[i]);
            if(checkElementInPossibleMoves(arrayOfDestinationCoordinates)){
                goalFound = true;
                break mainLoop;
            } else{
                previouslyVisited = previouslyVisited.concat(possibleMoves);
            }
            queue = queue.concat(possibleMoves);
            queue.shift();
        }
    }
    if(goalFound){
        goalNode = possibleMoves.find((element)=>{
            return JSON.stringify(arrayOfDestinationCoordinates) === JSON.stringify(element);
        });
        shortestPathToTheGoal.push(goalNode);
        let previousNode = goalNode.previousNode;
        while(previousNode !== arrayOfOriginCoordinates){
            shortestPathToTheGoal.push(previousNode);
            previousNode = previousNode.previousNode;
        }
        shortestPathToTheGoal.push(previousNode);
    }
    shortestPathToTheGoal = deletePreviousNodeFromNodes(shortestPathToTheGoal).reverse();
    console.log(`You made it in ${shortestPathToTheGoal.length - 1} moves! Here's your path:`);
    for(let i = 0; i < shortestPathToTheGoal.length; i++){
        console.log(shortestPathToTheGoal[i]);
    }
    
    return;
}
console.log(knightMoves([3,3],[4,3]));