// =====================================
// GET ELEMENTS
// =====================================


const totalPlayers =
document.getElementById("totalPlayers");


const presentCount =
document.getElementById("presentCount");


const absentCount =
document.getElementById("absentCount");


const percentage =
document.getElementById("percentage");


const dashboardTitle =
document.getElementById("dashboardTitle");




// =====================================
// LOAD DASHBOARD
// =====================================


function loadDashboard(){



// Game Name

let game =
localStorage.getItem("gameName");



if(game){

dashboardTitle.innerHTML =
game+" Dashboard";

}





// Players

let players =
localStorage.getItem("players");



if(players){


players =
JSON.parse(players);



totalPlayers.innerHTML =
players.length;


}





// Attendance

let history =
localStorage.getItem(
"attendanceHistory"
);



if(!history){


return;


}



history =
JSON.parse(history);




// Today's Date

let today =
new Date()
.toLocaleDateString("en-GB");




let todayData =
history[today];



let present=0;

let absent=0;




if(todayData){



Object.values(todayData)
.forEach(function(status){



if(status==="Present"){


present++;


}


else if(status==="Absent"){


absent++;


}



});



}



presentCount.innerHTML =
present;



absentCount.innerHTML =
absent;



let total =
present+absent;



if(total>0){



percentage.innerHTML =
((present/total)*100)
.toFixed(2)+"%";


}



else{


percentage.innerHTML="0%";


}



}



loadDashboard();