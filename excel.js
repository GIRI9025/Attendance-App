// =====================================
// DAILY ATTENDANCE EXCEL DOWNLOAD
// =====================================


function downloadTodayAttendance(){



    let today =
    new Date().toLocaleDateString("en-GB");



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



    let todayData =
    history[today];



    if(!todayData){


        alert(
        "Today Attendance Not Found"
        );


        return;


    }





    let excelData = [];



    excelData.push(
    [
        "Player Name",
        "Status"
    ]);





    Object.keys(todayData)
    .forEach(function(player){


        excelData.push([

            player,

            todayData[player]

        ]);


    });





    createExcel(
        excelData,
        "Today_Attendance.xlsx"
    );



}







// =====================================
// FULL HISTORY EXCEL DOWNLOAD
// =====================================


function downloadHistoryExcel(){



    let history =
    localStorage.getItem(
        "attendanceHistory"
    );




    if(!history){


        alert(
        "No History Found"
        );


        return;


    }



    history =
    JSON.parse(history);




    let excelData=[];



    excelData.push([

        "Date",
        "Player Name",
        "Status"

    ]);






    Object.keys(history)
    .forEach(function(date){



        Object.keys(history[date])
        .forEach(function(player){



            excelData.push([

                date,

                player,

                history[date][player]


            ]);



        });



    });







    createExcel(

        excelData,

        "Attendance_History.xlsx"

    );



}








// =====================================
// CREATE EXCEL FUNCTION
// =====================================


function createExcel(data,fileName){



    let worksheet =
    XLSX.utils.aoa_to_sheet(data);



    let workbook =
    XLSX.utils.book_new();




    XLSX.utils.book_append_sheet(

        workbook,

        worksheet,

        "Attendance"

    );




    XLSX.writeFile(

        workbook,

        fileName

    );



}