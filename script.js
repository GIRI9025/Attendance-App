let students =
JSON.parse(localStorage.getItem("attendance")) || [];



let date = new Date().toLocaleDateString();



document.getElementById("today").innerHTML = "Date : " + date;



let oldTitle = localStorage.getItem("gameTitle");


if(oldTitle){
document.getElementById("title").innerHTML = oldTitle + " Attendance";

}


function setTitle(){

let name = document.getElementById("gameName").value;


if(name==""){

alert("Enter Game Name");
return;

}



document.getElementById("title").innerHTML = name + " Attendance";

localStorage.setItem("gameTitle",name);


}






function save(){

localStorage.setItem("attendance",JSON.stringify(students));

}


function addStudent(){


let name = document.getElementById("name").value;


if(name==""){

alert("Enter Student Name");
return;

}

students.push({

name:name,
status:"",
date:date,
time:""

});


save();


document.getElementById("name").value="";


display();


}







function mark(index,status){

let now = new Date();

let time = now.toLocaleTimeString();


students[index].status = status;

students[index].time = time;


save();

display();

}







function removeStudent(index){


students.splice(index,1);


save();


display();


}


function display(){

let list = document.getElementById("list");

let search =
document.getElementById("search").value.toLowerCase();


list.innerHTML="";


students.forEach((s,index)=>{


if(s.name.toLowerCase().includes(search)){



list.innerHTML += `


<div class="student">


<div>

<h3 class="student-name">${s.name}</h3>

<br>


<button class="present"
onclick="mark(${index},'PRESENT')">

Present

</button>


<button class="absent"
onclick="mark(${index},'ABSENT')">

Absent

</button>


<button class="delete"
onclick="removeStudent(${index})">

Delete

</button>


</div>



<div class="statusBox">


<b>${s.status}</b>


<br>

${s.date}


<br>

${s.time}


</div>



</div>


`;



}


});


}

function downloadPDF(){

    if(students.length == 0){
        alert("No Attendance Data");
        return;
    }


    const { jsPDF } = window.jspdf;

    let doc = new jsPDF();


    let title = localStorage.getItem("gameTitle") || "Attendance";


    doc.setFontSize(18);

    doc.text(
        title + " Attendance",
        10,
        20
    );


    let y = 35;


    students.forEach((s,index)=>{


        let status = s.status || "Not Marked";


        doc.setFontSize(12);


        doc.text(
        `${index+1}. ${s.name} - ${status} - ${s.date}`,
        10,
        y
        );


        y += 10;


    });


    doc.save(
        title + "_Attendance.pdf"
    );

}


display();