// =====================================
// GET ELEMENTS
// =====================================


const monthPicker =
document.getElementById("monthPicker");


const generateReport =
document.getElementById("generateReport");


const monthlyTable =
document.getElementById("monthlyTable");




// =====================================
// BUTTON CLICK
// =====================================


generateReport.addEventListener(
"click",
generateMonthlyReport
);





function generateMonthlyReport(){



    let selectedMonth =
    monthPicker.value;



    if(selectedMonth===""){


        alert("Select Month");


        return;


    }




    let history =
    localStorage.getItem(
        "attendanceHistory"
    );



    if(!history){


        alert("No Attendance Found");


        return;


    }



    history =
    JSON.parse(history);




    let report={};




    Object.keys(history)
    .forEach(function(date){



        let parts =
        date.split("/");



        let formattedMonth =
        parts[2]+"-"+
        parts[1];



        if(formattedMonth===selectedMonth){



            Object.keys(history[date])
            .forEach(function(player){



                if(!report[player]){


                    report[player]={

                        present:0,

                        absent:0

                    };


                }




                if(history[date][player]
                ==="Present"){


                    report[player].present++;


                }

                else if(
                history[date][player]
                ==="Absent"){


                    report[player].absent++;


                }




            });



        }




    });




    displayReport(report);


}






// =====================================
// DISPLAY REPORT
// =====================================


function displayReport(report){


    monthlyTable.innerHTML="";



    Object.keys(report)
    .forEach(function(player){



        let present =
        report[player].present;


        let absent =
        report[player].absent;



        let total =
        present + absent;




        let percentage = 0;



        if(total>0){


            percentage =
            ((present/total)*100)
            .toFixed(2);


        }





        monthlyTable.innerHTML += `


        <tr>


        <td>
        ${player}
        </td>



        <td>
        ${present}
        </td>



        <td>
        ${absent}
        </td>



        <td>
        ${total}
        </td>



        <td>
        ${percentage}%
        </td>



        </tr>


        `;



    });



}