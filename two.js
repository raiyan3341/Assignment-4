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