let h1 = document.getElementById("username");
let image = document.getElementById("userimage");
let h2 = document.getElementById("secondname");
let btn = document.getElementById("btn");
let moreBtn = document.getElementById("moreBtn");

let email = document.getElementById("email");
let phone = document.getElementById("phone");
let country = document.getElementById("country");
let age = document.getElementById("age");

let info = document.getElementById("info");
let body = document.body;

let currentUser = {}; 

function getUser(){

    fetch("https://randomuser.me/api/")
    .then(res => res.json())
    .then(data => {

        let user = data.results[0]
        currentUser = user; 

        
        image.src = user.picture.large
        h1.textContent = user.name.first
        h2.textContent = user.name.last

     
        if(user.gender === "female"){
            body.style.backgroundColor = "pink"
        }else{
            body.style.backgroundColor = "lightblue"
        }

        info.style.display = "none"
        email.textContent = "Email: " + user.email
        phone.textContent = "Phone: " + user.phone
        country.textContent = "Country: " + user.location.country
        age.textContent = "Age: " + user.dob.age
    })
}


moreBtn.addEventListener("click", () => {
    if(info.style.display === "none"){
        info.style.display = "block"
    }else{
        info.style.display = "none"
    }
})

btn.addEventListener("click", getUser)

getUser()