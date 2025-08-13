// PROBLEM : 01
function totalFine(fare){
    if (typeof fare !== 'number' || fare <= 0){
        return "Invalid";
    }
    let percentage = 20;
    let charge = fare * percentage / 100;
    let serviceCharge = 30;
    let total = fare + charge + serviceCharge;
    return total;
}

// PROBLEM : 02
function onlyCharacter(str){
    if (typeof str !== "string"){
        return "Invalid";
    }

    let result = "";
    for (let char of str){
        if (char !== " "){
            result = result + char.toUpperCase();
        }
    }
    return result;
}

// PROBLEM : 03
function bestTeam( player1, player2){
    if(typeof player1 !== "object" || player1 === null){
        return "Invalid";
    }

    if(typeof player2 !== "object" || player2 === null){
        return "Invalid";
    }
    const foulPlayer1 = player1.foul;
    const foulPlayer2 = player2.foul;
    const yellowCardPlayer1 = player1.cardY;
    const yellowCardPlayer2 = player2.cardY;
    const redCardPlayer1 = player1.cardR;
    const redCardPlayer2 = player2.cardR;

    const totalPlayer1 = foulPlayer1 + yellowCardPlayer1 + redCardPlayer1;
    const totalPlayer2 = foulPlayer2 + yellowCardPlayer2 + redCardPlayer2;

    if(totalPlayer1 < totalPlayer2){
        return player1.name;
    }
    else if(totalPlayer2 < totalPlayer1){
        return player2.name;
    } 
    else{
        return "Tie";
    }
}


// PROBLEM : 04
function isSame(arr1, arr2){
    let array1 = Array.isArray(arr1);
    if(array1 === false){
        return "Invalid";
    }

    let array2 = Array.isArray(arr2);
    if(array2 === false){
        return "Invalid";
    }

    if(arr1.length !== arr2.length){
        return false;
    }

    let index = 0;
    for(let value of arr1){
        if (value !== arr2[index]){
            return false;
        }
        index++;
    }
    return true;
}


// PROBLEM : 05
function resultReport(marks){
    let isArray = Array.isArray(marks);
    if(isArray === false){
        return "Invalid";
    }

    let total = 0;
    let passSub = 0;
    let failSub = 0;

    for(let mark of marks){
        total = total + mark;
        if(mark >= 40){
            passSub += 1;
        } 
        else{
            failSub = failSub + 1;
        }
    }

    let finalScore;
    if(marks.length === 0){
        finalScore = 0;
    }
    else{
        finalScore = Math.round(total / marks.length);
    }
    
    return{
        finalScore: finalScore, pass: passSub, fail: failSub
    };
}

