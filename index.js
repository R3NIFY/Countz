
  let countEl = document.getElementById("count-el");
  let saveEl = document.getElementById("save-el");

  let count = 0;

  function increment() {
    count += 1;
    countEl.textContent = count;
  }

  function save() {
    let countStr = count + " - " ;
    saveEl.textContent += countStr

    countEl.textContent = 0;
    count = 0;
  }









  /*let username = "per";

  let message = "You have three new notifications";

  
  let messageToUser = `${message}, ${username}!`;

  console.log(messageToUser);


  let name = "Ren";

  let greeting = "Hi, my name is";

  let myGreeting = `${greeting} ${name}!`;

  console.log(myGreeting);*/


  /*let name1 = 42;

  let greeting1 = "Hi, my name is";

  let mygreeting1 = greeting1 + " " + name1;*/

  //console.log(mygreeting1);

  //console.log(4+5);   // 9
  //console.log("2" + "4"); // "24"
 // console.log("5" + 1); // "51"
  //console.log(100 + "100"); // "100100"















  /*let count = 5;

  count += 1;

  console.log(count);

  function increment() {
    console.log("Fuck You Asshole!");
  }*/


  /*function num() {
    console.log(42);
  } 
  
  num();*/

  /*let lap1 = 34;
  let lap2 = 33;
  let lap3 = 36;

  function totalLapTime() {
    let totalTime = lap1 + lap2 + lap3;
    console.log(totalTime);
  }

  totalLapTime();*/

  /*let lapscompleted = 0;

  function totalCompletedLaps() {
    lapscompleted += 1;
  }

  totalCompletedLaps();
  totalCompletedLaps();
  totalCompletedLaps();

  console.log(lapscompleted);*/


  /*function  countdown() {
    console.log(5);
    console.log(4);
    console.log(3);
    console.log(2);
    console.log(1);
  }
 
  countdown();

  countdown();*/
 
  /*let firstBatch = 5;
  let secondBatch = 7;

  let count = firstBatch + secondBatch;
  console.log(count);*/

  //-------------------------------------

  /*let myAge = 26;
  let humanDogRatio = 7;

  let myDogAge = myAge * humanDogRatio;
  console.log(myDogAge);*/

  //--------------------------------------
  /*let bonusPoints = 50;
  console.log(bonusPoints);

  bonusPoints = bonusPoints + 50;
  console.log(bonusPoints);

  bonusPoints = bonusPoints - 75;
  console.log(bonusPoints);

  bonusPoints = bonusPoints + 45;
  console.log(bonusPoints);*/