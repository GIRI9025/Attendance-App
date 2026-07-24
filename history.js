// =====================================
// GET HTML ELEMENTS
// =====================================

const historyTitle =
document.getElementById("historyTitle");

const historyTable =
document.getElementById("historyTable");

const historyDate =
document.getElementById("historyDate");


// =====================================
// SHOW CURRENT DATE
// =====================================

function showDate(){

    let today = new Date();

    historyDate.innerHTML =
    "Today : " + today.toLocaleDateString("en-GB");

}

showDate();



// =====================================
// LOAD HISTORY DATA
// =====================================

function loadHistory(){


    // Load Game Name

    let gameName =
    localStorage.getItem("gameName");


    if(gameName){

        historyTitle.innerHTML =
        gameName + " Attendance History";

    }




    // Get Attendance History

    let savedHistory =
    localStorage.getItem("attendanceHistory");



    console.log(savedHistory);



    if(savedHistory == null){


        historyTable.innerHTML = `

        <tr>

        <td colspan="3">

        No Attendance History Found

        </td>

        </tr>

        `;


        return;


    }





    let attendanceHistory =
    JSON.parse(savedHistory);




    displayHistory(attendanceHistory);



}





// =====================================
// DISPLAY HISTORY
// =====================================


function displayHistory(data){


    historyTable.innerHTML = "";



    let hasData = false;



    Object.keys(data).forEach(function(date){



        let players =
        data[date];




        Object.keys(players).forEach(function(player){



            hasData = true;



            let status =
            players[player];




            let statusText = "";



            if(status === "Present"){


                statusText = `

                <span class="statusPresent">

                🟢 Present

                </span>

                `;


            }


            else if(status === "Absent"){


                statusText = `

                <span class="statusAbsent">

                🔴 Absent

                </span>

                `;


            }


            else{


                statusText = "-";


            }






            historyTable.innerHTML += `


            <tr>


            <td>

            ${date}

            </td>



            <td>

            ${player}

            </td>



            <td>

            ${statusText}

            </td>



            </tr>



            `;



        });



    });





    if(!hasData){


        historyTable.innerHTML = `


        <tr>

        <td colspan="3">

        No Attendance Found

        </td>

        </tr>


        `;


    }




}





// =====================================
// START
// =====================================

loadHistory();