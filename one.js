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

