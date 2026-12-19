let args = process.argv.slice(2);
let longestResult = "";
if (args.length > 0) {
    let firstString = args[0];
        for (let i = 0; i < firstString.length; i++) {
        for (let j = i + 1; j <= firstString.length; j++) {
            let currentSub = firstString.substring(i, j);
            let isFoundInAll = true;
            for (let k = 1; k < args.length; k++) {
                if (args[k].indexOf(currentSub) === -1) {
                    isFoundInAll = false;
                    break; 
                }
            }
            if (isFoundInAll) {
                if (currentSub.length > longestResult.length) {
                    longestResult = currentSub;
                }
            }
        }
    }
}
console.log(longestResult);