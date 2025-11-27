

// Local Storage


// let ls = localStorage;

// ls.setItem("sname","Rajesh")

// ls.setItem("age",25)

// console.log(ls.getItem("sname"))

// console.log(ls.length)

// console.log("first key is: "+ls.key(1)+" and age is "+ls.getItem("age"))

// ls.removeItem("age");

// ls.clear()



//  Session storage


// let ss = sessionStorage;

// ss.setItem("sname","rama")

// ss.setItem("age",36)


// console.log(ss.getItem("age"));

// console.log(ss.length)






// Task using session storage tokens


let timer;

const box = document.getElementById("statusBox");


//Set the default token at start (only if not present)
	
if (!sessionStorage.getItem("status")) {

	sessionStorage.setItem("status", "logout");
}


//Load the token value and display it
	
showStatus(sessionStorage.getItem("status"));



function mouseMove() {
// Set token first
sessionStorage.setItem("status", "login");

showStatus("login");

clearTimeout(timer);

timer = setTimeout(() => {

	sessionStorage.setItem("status", "logout");

	showStatus("logout");

	}, 3000);
}


function showStatus(state) {
	
    if (state === "login") {

        box.innerText = "Login Successfully";
        box.color = "white"; 
        box.style.backgroundColor = "green";
        }

        else {

        box.innerText = "Logged Out";
        box.color = "white";
        box.style.backgroundColor = "red";
        }
            
}