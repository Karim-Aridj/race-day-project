let registerEarly = true;
let raceNumber = Math.floor(Math.random() * 1000);

    if (registerEarly) {
    console.log("Runner registered early");
} else {
    console.log("Runner registered late");
}

let runnerAge = 17
if (runnerAge >= 18 && registerEarly){
    raceNumber+=1000
}

if (runnerAge >= 18 && registerEarly){
    console.log(`${raceNumber}You will race at 9:30 am`)
}else if(runnerAge >= 18) {
    console.log(`${raceNumber} you will race at 11:30 am`)
}

if(runnerAge < 18 ){
    console.log(`${raceNumber} you will run at 12:30 pm`)
}
