function isStarted(boolean) {
  console.log("Remote start initiated...");
  if(boolean === true){
    console.log('Car started successfully');
  } else {
    console.log('unable to start');
  }
}

isStarted(true);
