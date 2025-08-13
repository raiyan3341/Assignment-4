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



