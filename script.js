/* =====================================
   HABIT TRACKER DASHBOARD
   JAVASCRIPT PART 1
===================================== */


/* =========================
   HABITS DATA
========================= */

let habits = [];



/* =========================
   DOM ELEMENTS
========================= */


const habitForm = document.getElementById("habitForm");

const habitInput = document.getElementById("habitInput");

const habitContainer = document.getElementById("habitContainer");



const totalHabits =
document.getElementById("totalHabits");


const completedHabits =
document.getElementById("completedHabits");


const bestStreak =
document.getElementById("bestStreak");


const weeklyPercentage =
document.getElementById("weeklyPercentage");



/* =========================
   LOAD HABITS FROM STORAGE
========================= */


function loadHabits(){


    const savedData =
    localStorage.getItem("habits");



    if(savedData){

        habits = JSON.parse(savedData);

    }



    renderHabits();

    updateStatistics();


}



loadHabits();



/* =========================
   SAVE HABITS
========================= */


function saveHabits(){


    localStorage.setItem(

        "habits",

        JSON.stringify(habits)

    );


}



/* =========================
   ADD NEW HABIT
========================= */


habitForm.addEventListener(
"submit",
function(event){


    event.preventDefault();



    let name =
    habitInput.value.trim();



    if(name===""){

        return;

    }



    let newHabit = {


        id:Date.now(),


        name:name,


        completed:false,


        streak:0,


        created:
        new Date().toLocaleDateString()


    };



    habits.push(newHabit);



    saveHabits();



    renderHabits();



    updateStatistics();



    habitInput.value="";



});



/* =========================
   DISPLAY HABITS
========================= */


function renderHabits(){


    habitContainer.innerHTML="";



    // Empty condition

    if(habits.length===0){


        habitContainer.innerHTML = `


        <div class="emptyState">


            <i class="fa-solid fa-seedling"></i>


            <h3>No Habits Yet</h3>


            <p>
            Start building your future one habit at a time.
            </p>


        </div>


        `;


        return;


    }




    habits.forEach(function(habit){



        let card =
        document.createElement("div");



        card.className="habitCard";



        card.innerHTML = `


        <h3>${habit.name}</h3>


        <p>
        📅 Created:
        ${habit.created}
        </p>


        <p>
        🔥 Streak:
        ${habit.streak}
        </p>



        <button 
        class="completeBtn"
        onclick="completeHabit(${habit.id})">

        <i class="fa-solid fa-check"></i>
        Complete

        </button>



        <button 
        class="editBtn"
        onclick="editHabit(${habit.id})">

        <i class="fa-solid fa-pen"></i>
        Edit

        </button>



        <button 
        class="deleteBtn"
        onclick="deleteHabit(${habit.id})">

        <i class="fa-solid fa-trash"></i>
        Delete

        </button>



        `;



        habitContainer.appendChild(card);



    });


}
/* =====================================
   JAVASCRIPT PART 2
   HABIT ACTIONS + STATISTICS
===================================== */



/* =========================
   DELETE HABIT
========================= */


function deleteHabit(id){


    habits = habits.filter(function(habit){


        return habit.id !== id;


    });



    saveHabits();


    renderHabits();


    updateStatistics();



}




/* =========================
   EDIT HABIT
========================= */


function editHabit(id){



    let habit =
    habits.find(function(item){


        return item.id === id;


    });



    let newName =
    prompt(
        "Edit your habit:",
        habit.name
    );



    if(newName !== null && newName.trim() !== ""){


        habit.name =
        newName.trim();



        saveHabits();


        renderHabits();


    }


}




/* =========================
   COMPLETE HABIT
========================= */


function completeHabit(id){



    let habit =
    habits.find(function(item){


        return item.id === id;


    });



    if(habit.completed === false){


        habit.completed = true;


        habit.streak++;


    }


    else{


        habit.completed = false;


    }



    saveHabits();



    renderHabits();



    updateStatistics();



}




/* =========================
   UPDATE STATISTICS
========================= */

function updateStatistics(){


    // Total Habits

    document.getElementById("totalHabits").innerText =
    habits.length;



    // Completed Habits

    let completed =
    habits.filter(function(habit){

        return habit.completed === true;

    });



    document.getElementById("completedHabits").innerText =
    completed.length;



    // Best Streak

    let maxStreak = 0;


    habits.forEach(function(habit){


        if(habit.streak > maxStreak){

            maxStreak = habit.streak;

        }


    });



    document.getElementById("bestStreak").innerText =
    maxStreak;



    // Weekly Percentage

    let percentage = 0;


    if(habits.length > 0){


        percentage =
        Math.round(
        (completed.length / habits.length) * 100
        );


    }



   const percentText = document.getElementById("progressText");

if(percentText){

    percentText.innerText = percentage + "%";

}

    // Progress bar

    let fill =
    document.getElementById("progressFill");


    if(fill){

        fill.style.width =
        percentage + "%";

    }



}
/* =========================
   UPDATE PROGRESS BAR
========================= */


function updateProgress(value){



    const progressFill =
    document.getElementById("progressFill");



    const progressText =
    document.getElementById("progressText");



    if(progressFill){


        progressFill.style.width =
        value + "%";


    }



    if(progressText){


        progressText.innerText =
        value + "%";


    }




}
/* =====================================
   JAVASCRIPT PART 3
   SEARCH + FILTER + THEME + CLOCK
===================================== */


/* =========================
   SEARCH HABITS
========================= */


const searchHabit =
document.getElementById("searchHabit");



if(searchHabit){


searchHabit.addEventListener(
"input",
function(){


    let value =
    this.value.toLowerCase();



    document.querySelectorAll(".habitCard")
    .forEach(function(card){


        let title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();



        if(title.includes(value)){


            card.style.display="block";


        }
        else{


            card.style.display="none";


        }



    });



});


}




/* =========================
   FILTER HABITS
========================= */


const filterHabit =
document.getElementById("filterHabit");



if(filterHabit){


filterHabit.addEventListener(
"change",
function(){


    let filter =
    this.value;



    document.querySelectorAll(".habitCard")
    .forEach(function(card,index){



        let habit =
        habits[index];



        if(filter==="all"){


            card.style.display="block";


        }



        else if(filter==="completed"){


            card.style.display =
            habit.completed ?
            "block" :
            "none";


        }



        else if(filter==="pending"){


            card.style.display =
            !habit.completed ?
            "block" :
            "none";


        }



    });


});


}





/* =========================
   REFRESH BUTTON
========================= */


const refreshBtn =
document.getElementById("refreshBtn");



if(refreshBtn){


refreshBtn.addEventListener(
"click",
function(){


    renderHabits();


    updateStatistics();


});


}





/* =========================
   RESET SYSTEM
========================= */


const resetBtn =
document.getElementById("resetBtn");



if(resetBtn){


resetBtn.addEventListener(
"click",
function(){



    let confirmReset =
    confirm(
    "Are you sure you want to delete all habits?"
    );



    if(confirmReset){



        habits=[];



        localStorage.removeItem(
        "habits"
        );



        renderHabits();



        updateStatistics();



    }



});


}





/* =========================
   LIVE DATE
========================= */


const currentDate =
document.getElementById("currentDate");



function showDate(){



    if(currentDate){


        currentDate.innerText =
        new Date()
        .toDateString();


    }



}


showDate();





/* =========================
   LIVE CLOCK
========================= */


const clock =
document.getElementById("clock");



function updateClock(){



    if(clock){


        clock.innerText =
        new Date()
        .toLocaleTimeString();


    }



}



setInterval(
updateClock,
1000
);



updateClock();





/* =========================
   DARK / LIGHT MODE
========================= */


const themeBtn =
document.getElementById("themeBtn");



if(themeBtn){



themeBtn.addEventListener(
"click",
function(){



    document.body.classList.toggle(
    "dark"
    );



    if(document.body.classList.contains("dark")){


        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';



        localStorage.setItem(
        "theme",
        "dark"
        );



    }

    else{


        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';



        localStorage.setItem(
        "theme",
        "light"
        );


    }



});


}





/* =========================
   LOAD SAVED THEME
========================= */


window.addEventListener(
"load",
function(){



    let savedTheme =
    localStorage.getItem("theme");



    if(savedTheme==="dark"){



        document.body.classList.add(
        "dark"
        );



        if(themeBtn){


            themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';


        }


    }



});
/* =====================================
   JAVASCRIPT PART 4
   CHART + ACHIEVEMENTS + QUOTES
===================================== */


/* =========================
   WEEKLY CHART
========================= */


let habitChart;



function createChart(){


    const chartElement =
    document.getElementById("habitChart");



    if(!chartElement){

        return;

    }



    const completedCount =
    habits.filter(function(habit){

        return habit.completed;

    }).length;



    const pendingCount =
    habits.length - completedCount;



    if(habitChart){

        habitChart.destroy();

    }



    habitChart = new Chart(
        chartElement,
        {

        type:"doughnut",


        data:{


            labels:[

                "Completed",

                "Pending"

            ],


            datasets:[{

                data:[

                    completedCount,

                    pendingCount

                ]


            }]


        },


        options:{


            responsive:true,


            plugins:{


                legend:{


                    labels:{


                        color:"white"


                    }


                }


            }


        }


    });



}





/* =========================
   ACHIEVEMENT BADGE
========================= */


function updateBadge(){


    const badge =
    document.getElementById("badge");



    if(!badge){

        return;

    }



    let percentage = 0;



    if(habits.length > 0){


        let completed =
        habits.filter(function(habit){


            return habit.completed;


        });



        percentage =
        Math.round(
        (completed.length / habits.length)*100
        );


    }





    if(percentage===100 && habits.length>0){


        badge.innerHTML =
        "🏆 Habit Master";


    }


    else if(percentage>=75){


        badge.innerHTML =
        "🥇 Consistency Champion";


    }


    else if(percentage>=50){


        badge.innerHTML =
        "🥈 Habit Builder";


    }


    else{


        badge.innerHTML =
        "🌱 Beginner";


    }



}





/* =========================
   DAILY QUOTES
========================= */


const quotes=[


"Small steps every day create big results.",


"Success is built through daily consistency.",


"Your future is created by your habits today.",


"Discipline is choosing what you want most.",


"Great things take time and patience."



];




function loadQuote(){



    const quote =
    document.getElementById("quote");



    if(quote){



        let random =
        Math.floor(
        Math.random()*quotes.length
        );



        quote.innerText =
        quotes[random];



    }


}





/* =========================
   100% COMPLETION MESSAGE
========================= */


function checkCompletion(){



    if(habits.length===0){

        return;

    }



    let completed =
    habits.filter(function(habit){


        return habit.completed;


    }).length;



    if(completed===habits.length){



        const motivation =
        document.getElementById("motivation");



        if(motivation){



            motivation.innerHTML =
            "🎉 Amazing! All habits completed!";


        }


    }



}





/* =========================
   UPDATE EVERYTHING
========================= */


function updateDashboard(){


    updateStatistics();


    createChart();


    updateBadge();


    checkCompletion();


}





/* =========================
   INITIAL LOAD
========================= */


window.addEventListener(
"load",
function(){


    renderHabits();


    updateDashboard();


    loadQuote();


});