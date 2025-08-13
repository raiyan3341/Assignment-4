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