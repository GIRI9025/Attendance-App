// =====================================
// GET HTML ELEMENTS
// =====================================

const attendanceHeading =
document.getElementById("attendanceHeading");

const attendanceDate =
document.getElementById("attendanceDate");

const attendanceTable =
document.getElementById("attendanceTable");

const saveAttendance =
document.getElementById("saveAttendance");



// =====================================
// VARIABLES
// =====================================

let players = [];

let todayAttendance = {};



// =====================================
// GET TODAY DATE
// =====================================

function getTodayDate(){

    let today = new Date();

    let date =
    today.toLocaleDateString("en-GB");

    return date;

}



// Show Date

attendanceDate.innerHTML =
"Date : " + getTodayDate();




// =====================================
// LOAD DATA
// =====================================


function loadAttendanceData(){



    // Load Game Name

    let gameName =
    localStorage.getItem("gameName");



    if(gameName){

        attendanceHeading.innerHTML =
        gameName + " Attendance";

    }





    // Load Players

    let savedPlayers =
    localStorage.getItem("players");



    if(savedPlayers){


        players =
        JSON.parse(savedPlayers);


    }



    createAttendanceTable();



}



loadAttendanceData();







// =====================================
// CREATE TABLE
// =====================================


// =====================================
// CREATE ATTENDANCE TABLE
// =====================================

function createAttendanceTable(){


    attendanceTable.innerHTML="";


    players.forEach(function(player,index){



        let oldStatus =
        todayAttendance[player] || "";



        attendanceTable.innerHTML += `


        <tr>


        <td>
        ${index+1}
        </td>


        <td>
        ${player}
        </td>


        <td>


        <button
        class="presentBtn"
        onclick="markAttendance('${player}','Present')">


        ✔ Present


        </button>


        </td>



        <td>


        <button
        class="absentBtn"
        onclick="markAttendance('${player}','Absent')">


        ✖ Absent


        </button>


        </td>




        <td id="status-${player}">


        ${oldStatus}


        </td>




        <td>


        <button
        class="editBtn"
        onclick="editAttendance('${player}')">


        Edit


        </button>


        </td>



        </tr>


        `;



    });


}







// =====================================
// MARK ATTENDANCE
// =====================================


function markAttendance(player,status){



    todayAttendance[player]=status;



    let statusBox =
    document.getElementById(
    "status-"+player
    );



    if(status==="Present"){


        statusBox.innerHTML =
        "🟢 Present";



        statusBox.style.color =
        "green";


    }

    else{


        statusBox.innerHTML =
        "🔴 Absent";



        statusBox.style.color =
        "red";



    }



}







// =====================================
// SAVE ATTENDANCE
// =====================================


saveAttendance.addEventListener(
"click",
function(){



    let date =
    getTodayDate();




    let attendanceHistory =
    localStorage.getItem(
    "attendanceHistory"
    );




    if(attendanceHistory){


        attendanceHistory =
        JSON.parse(attendanceHistory);



    }

    else{


        attendanceHistory={};


    }






    attendanceHistory[date]=
    todayAttendance;




    localStorage.setItem(

    "attendanceHistory",

    JSON.stringify(attendanceHistory)

    );





    alert(
    "Attendance Saved Successfully"
    );



});

// =====================================
// EDIT ATTENDANCE
// =====================================


function editAttendance(player){



    let current =
    todayAttendance[player];



    if(current==="Present"){


        markAttendance(
            player,
            "Absent"
        );


    }

    else{


        markAttendance(
            player,
            "Present"
        );


    }


}