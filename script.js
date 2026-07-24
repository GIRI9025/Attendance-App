// =====================================
// GET HTML ELEMENTS
// =====================================

const attendanceTitle = document.getElementById("attendanceTitle");

const currentDate = document.getElementById("currentDate");

const gameNameInput = document.getElementById("gameName");
const saveGameBtn = document.getElementById("saveGameBtn");

const playerNameInput = document.getElementById("playerName");

const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");

const searchPlayer = document.getElementById("searchPlayer");

const playerTable = document.getElementById("playerTable");

const playerCount = document.getElementById("playerCount");


// =====================================
// VARIABLES
// =====================================

// All players store aagum
let players = [];


// Edit panna player index
let editIndex = -1;



// =====================================
// SHOW CURRENT DATE
// =====================================

function showDate(){

    let today = new Date();

    let date =
    today.toLocaleDateString("en-GB");


    currentDate.innerHTML = date;

}

showDate();



// =====================================
// LOAD DATA FROM LOCAL STORAGE
// =====================================

function loadData(){


    // Load Players

    let savedPlayers =
    localStorage.getItem("players");


    if(savedPlayers){

        players =
        JSON.parse(savedPlayers);

    }



    // Load Game Name

    let savedGame =
    localStorage.getItem("gameName");


    if(savedGame){

        attendanceTitle.innerHTML =
        savedGame + " Attendance";


        gameNameInput.value =
        savedGame;

    }



    displayPlayers();

}


loadData();




// =====================================
// SAVE PLAYERS
// =====================================


function savePlayers(){

    localStorage.setItem(
        "players",
        JSON.stringify(players)
    );

}




// =====================================
// SAVE GAME NAME
// =====================================


saveGameBtn.addEventListener(
"click",
function(){


    let game =
    gameNameInput.value.trim();



    if(game === ""){

        alert("Enter Game Name");

        return;

    }



    localStorage.setItem(
        "gameName",
        game
    );



    attendanceTitle.innerHTML =
    game + " Attendance";



    alert("Game Name Saved");


});





// =====================================
// DISPLAY PLAYERS
// =====================================


function displayPlayers(){


    playerTable.innerHTML="";



    playerCount.innerHTML =
    players.length;



    players.forEach(
    function(player,index){



        playerTable.innerHTML += `

        <tr>

        <td>${index+1}</td>


        <td>${player}</td>


        <td>

        <button 
        class="editBtn"
        onclick="editPlayer(${index})">

        Edit

        </button>


        </td>



        <td>


        <button
        class="deleteBtn"
        onclick="deletePlayer(${index})">


        Delete


        </button>


        </td>


        </tr>


        `;



    });



}// =====================================
// ADD PLAYER
// =====================================


addBtn.addEventListener(
"click",
addPlayer
);



function addPlayer(){


    let name =
    playerNameInput.value.trim();



    // Empty Check

    if(name === ""){

        alert("Enter Player Name");

        return;

    }




    // Duplicate Check

    let exist =
    players.some(function(player){


        return player.toLowerCase()
        === name.toLowerCase();


    });



    if(exist){

        alert("Player Already Exists");

        return;

    }




    // Add Player

    players.push(name);



    // Save LocalStorage

    savePlayers();



    // Refresh Table

    displayPlayers();



    // Clear Input

    playerNameInput.value="";


}







// =====================================
// EDIT PLAYER
// =====================================


function editPlayer(index){



    playerNameInput.value =
    players[index];



    editIndex = index;



    addBtn.style.display="none";



    updateBtn.style.display="block";



}







// =====================================
// UPDATE PLAYER
// =====================================


updateBtn.addEventListener(
"click",
updatePlayer
);



function updatePlayer(){



    if(editIndex === -1){


        alert("Select Player First");

        return;


    }




    let newName =
    playerNameInput.value.trim();





    if(newName === ""){


        alert("Enter Player Name");


        return;


    }





    // Duplicate Check

    let exist =
    players.some(function(player,index){


        return (

        player.toLowerCase()
        === newName.toLowerCase()

        &&

        index !== editIndex

        );


    });




    if(exist){


        alert("Player Already Exists");


        return;


    }





    // Update Name

    players[editIndex] =
    newName;




    savePlayers();


    displayPlayers();




    playerNameInput.value="";



    editIndex=-1;



    addBtn.style.display="block";

    updateBtn.style.display="none";



    alert("Player Updated");



}







// =====================================
// DELETE PLAYER
// =====================================



function deletePlayer(index){



    let confirmDelete =
    confirm(
    "Are you sure delete this player?"
    );



    if(confirmDelete){



        players.splice(index,1);



        savePlayers();



        displayPlayers();



    }



}







// =====================================
// SEARCH PLAYER
// =====================================



searchPlayer.addEventListener(
"keyup",
searchPlayers
);





function searchPlayers(){



    let value =
    searchPlayer.value.toLowerCase();




    let rows =
    playerTable.querySelectorAll("tr");




    rows.forEach(function(row){



        let name =
        row.children[1]
        .innerText
        .toLowerCase();





        if(name.includes(value)){



            row.style.display="";



        }

        else{


            row.style.display="none";


        }



    });



}

// ===============================
// DARK MODE
// ===============================


function toggleDarkMode(){


    document.body
    .classList.toggle("dark");



    localStorage.setItem(

    "darkMode",

    document.body
    .classList.contains("dark")

    );


}



// Load Dark Mode

if(
localStorage.getItem("darkMode")
==="true"
){

document.body
.classList.add("dark");

}