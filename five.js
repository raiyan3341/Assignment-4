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
