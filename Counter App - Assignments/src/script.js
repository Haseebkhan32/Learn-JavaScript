let zero = document.querySelector("#zero");
let addbtn = document.querySelector("#add");
let minus = document.querySelector("#minus");
minus.style.display = "none";
let reseticon = document.querySelector("#reset-1-btn");
let resetbox = document.querySelector("#Reset");
let close = document.querySelector("#close");
let Cancel = document.querySelector("#Cancel");
let yes = document.querySelector("#yes");
let infoicon = document.querySelector("#info-btn")
let infobox = document.querySelector("#info");
let infoclosebtn = document.querySelector("#info-close-btn");
let settingicon = document.querySelector("#setting-btn");
let settingbox = document.querySelector("#setting");
let settingclosebtn = document.querySelector("#setting-close-btn");
let setcount = document.querySelector("#setcount");
let on = document.querySelector(".on");
let Maximumbox = document.querySelector("#Maximum");
let Maximuminput = document.querySelector("#Maximuminput");
let availablebox = document.querySelector("#AVAILABLE");
let availablecount = document.querySelector("#availablecount");
let availabletext = document.querySelector("#availabletext");









let Maximum_count = 0;
let val = 0;

addbtn.addEventListener("click", function () {
    ++val;
    zero.textContent = val;
    minus.style.display = "block";
    --Maximum_count
    availablecount.textContent = Maximum_count;
    if (Maximum_count <= 0) {
        availablecount.textContent = Maximum_count;
        availabletext.textContent = "LIMIT REACHED"
    } else {
        availabletext.textContent = "AVAILABLE";
    }

});

minus.addEventListener("click", function () {
    --val;
    zero.textContent = val;
    if (val === 0) {
        minus.style.display = "none";
    }

    availablecount.textContent = ++Maximum_count;

    if (Maximum_count > 0) {
        availabletext.textContent = "AVAILABLE";
    } else {
        availabletext.textContent = "LIMIT REACHED"
    }
})



// RESET  PART //

reseticon.addEventListener("click", function () {
    resetbox.classList.remove('hidden');
});

yes.addEventListener("click", function () {
    resetbox.classList.add("hidden");
    val = 0;
    zero.textContent = val;
    minus.style.display = "none";
    on.checked = false;
    Maximumbox.classList.add("hidden");

    Maximum_count = 0;
    availablebox.classList.add("hidden");

});

close.addEventListener("click", function () {
    resetbox.classList.add("hidden");
});

Cancel.addEventListener("click", function () {
    resetbox.classList.add("hidden");
});


infoicon.addEventListener("click", function () {
    infobox.classList.remove("hidden");
});


// INFO PART 

infoclosebtn.addEventListener("click", function () {
    infobox.classList.add("hidden");
})

// SETTING PART

settingicon.addEventListener("click", function () {
    settingbox.classList.remove("hidden");
});

settingclosebtn.addEventListener("click", function () {
    settingbox.classList.add("hidden");
});

setcount.addEventListener("change", function () {
    val = setcount.value;
    zero.textContent = val;
    minus.style.display = "block";

});

on.addEventListener("click", function () {
    Maximumbox.classList.toggle('hidden');



});

Maximuminput.addEventListener("change", function () {
    val = 0;
    zero.textContent = val;
    Maximum_count = Maximuminput.value;
    availablebox.classList.remove("hidden");
    availablecount.textContent = Maximum_count;

    if (Maximum_count > 0) {
        availabletext.textContent = "AVAILABLE";
    } else {
        availabletext.textContent = "LIMIT REACHED"
    }

});



// COLOR THEME WORK


let box1 = document.querySelector(".box1");
let box2 = document.querySelector(".box2");
let box3 = document.querySelector(".box3");
let box4 = document.querySelector(".box4");
let box5 = document.querySelector(".box5");
let box6 = document.querySelector(".box6");
let box7 = document.querySelector(".box7");
let box8 = document.querySelector(".box8");
let box9 = document.querySelector(".box9");
let box10 = document.querySelector(".box10");
let box11 = document.querySelector(".box11");
let box12 = document.querySelector(".box12");


box1.addEventListener("click", function () {
    document.body.style.backgroundColor = "black";
    resetbox.style.backgroundColor = "black";
    settingbox.style.backgroundColor = "black";
})


box2.addEventListener("click", function () {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";

    resetbox.style.backgroundColor = "white";
    settingbox.style.backgroundColor = "white";
    infobox.style.backgroundColor = "white";
    resetbox.style.color = "black";
    settingbox.style.color = "black";
    infobox.style.color = "black";


    reseticon.style.backgroundColor = "white";
    settingicon.style.backgroundColor = "white";
    infoicon.style.backgroundColor = "white";
    reseticon.style.color = "black";
    settingicon.style.color = "black";
    infoicon.style.color = "black";
    zero.style.color = "black";
    availablecount.style.color = "black";
    availabletext.style.color = "black";
})


box3.addEventListener("click", function () {
    document.body.style.backgroundColor = "#FF1493";
    resetbox.style.backgroundColor = "#FF1493";
    settingbox.style.backgroundColor = "#FF1493";
    infobox.style.backgroundColor = "#FF1493";
})
box4.addEventListener("click", function () {
    document.body.style.backgroundColor = "#BA55D3";
    resetbox.style.backgroundColor = "#BA55D3";
    settingbox.style.backgroundColor = "#BA55D3";
    infobox.style.backgroundColor = "#BA55D3";
})
box5.addEventListener("click", function () {
    document.body.style.backgroundColor = "#8A2BE2";
    resetbox.style.backgroundColor = "#8A2BE2";
    settingbox.style.backgroundColor = "#8A2BE2";
    infobox.style.backgroundColor = "#8A2BE2";
})
box6.addEventListener("click", function () {
    document.body.style.backgroundColor = "#708090";
    resetbox.style.backgroundColor = "#708090";
    settingbox.style.backgroundColor = "#708090";
    infobox.style.backgroundColor = "#708090";
})
box7.addEventListener("click", function () {
    document.body.style.backgroundColor = "#00CED1";
    resetbox.style.backgroundColor = "#00CED1";
    settingbox.style.backgroundColor = "#00CED1";
    infobox.style.backgroundColor = "#00CED1";
})
box8.addEventListener("click", function () {
    document.body.style.backgroundColor = "#20B2AA";
    resetbox.style.backgroundColor = "#20B2AA";
    settingbox.style.backgroundColor = "#20B2AA";
    infobox.style.backgroundColor = "#20B2AA";
})
box9.addEventListener("click", function () {
    document.body.style.backgroundColor = "#4169E1";
    resetbox.style.backgroundColor = "#4169E1";
    settingbox.style.backgroundColor = "#4169E1";
    infobox.style.backgroundColor = "#4169E1";
})
box10.addEventListener("click", function () {
    document.body.style.backgroundColor = "#1E90FF";
    resetbox.style.backgroundColor = "#1E90FF";
    settingbox.style.backgroundColor = "#1E90FF";
    infobox.style.backgroundColor = "#1E90FF";
})
box11.addEventListener("click", function () {
    document.body.style.backgroundColor = "#00BFFF";
    resetbox.style.backgroundColor = "#00BFFF";
    settingbox.style.backgroundColor = "#00BFFF";
    infobox.style.backgroundColor = "#00BFFF";
})
box12.addEventListener("click", function () {
    document.body.style.backgroundColor = "#4682B4";
    resetbox.style.backgroundColor = "#4682B4";
    settingbox.style.backgroundColor = "#4682B4";
    infobox.style.backgroundColor = "#4682B4";
})



