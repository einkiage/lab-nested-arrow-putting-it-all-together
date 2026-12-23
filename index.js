function createLoginTracker(){
  const userinfo = {
    username:"User1",
    password:"password123"
  }
  let attemptCount = 0;
   const password = (passwordCheck)=>{
    attemptCount++;
    
    if( attemptCount > 3 ){
      console.log("Account locked due to too many failed attempts");
    }
    else if(passwordCheck === userinfo.password ){
    console.log("login successful");
    }else{
    console.log("Login failed");
    
  }
}

getAttempts = ()=>{
return attemptCount;
}

return {login:password,getAttempts};
}


const tracker= createLoginTracker();
tracker.login("Disaster");
console.log(tracker.getAttempts());
tracker.login("Makende");
tracker.login("password123");














































module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};