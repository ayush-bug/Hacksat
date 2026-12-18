function clock() {
    const now = new Date();

    document.querySelector(".clock").textContent =
        now.toLocaleString("en-IN", {
            weekday: "long",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
}

setInterval(clock, 1000);
clock();
if(localStorage.getItem("olduser")){
     document.querySelector(".newuser").style.display = "none";
}

document.getElementById("enter").addEventListener("click",function(){
  const username = document.getElementById("username");
    if(username.value === ""){
        alert("username can't be empty lol");
    }
    else{
         localStorage.setItem("gituser", username.value);
         localStorage.setItem("olduser","true");
         window.location.reload();
         document.querySelector(".newuser").style.display = "none";
    }
});


const gitname = localStorage.getItem("gituser");
async function getUserInfo() {
    try{
        const response = await fetch(
         //   `https://api.github.com/users/${gitname}`
        );
       if (!response.ok) {
    const error = await response.json();

    console.log("GitHub API Error:", error);
    throw new Error(error.message);
}
       const user = await response.json();
       document.getElementById("logo").src = user.avatar_url;
       document.getElementById("gitusername").textContent = user.login;
       document.getElementById("fullname").textContent = user.name;
       document.getElementById("bio").textContent = user.bio;
       document.getElementById("repos").textContent = user.public_repos;
       document.getElementById("follower").textContent = user.followers;
       document.getElementById("location").textContent = user.location;

    } catch(error){
        console.error(error);
}
};

getUserInfo();

function issData(){
   
     fetch("https://api.wheretheiss.at/v1/satellites/25544")

    .then(response => response.json())

    .then(data => {

    document.getElementById("iss-data").innerHTML = `
    <p class="iss"><strong>Name: </strong>${data.name}</p>
    <p class="iss"><strong>Latitude:</strong> ${data.latitude.toFixed(2)}°</p>

    <p class="iss"><strong>Longitude:</strong> ${data.longitude.toFixed(2)}°</p>

    <p class="iss"><strong>Altitude:</strong> ${data.altitude.toFixed(2)} km</p>

    <p class="iss"><strong>Velocity:</strong> ${Math.round(data.velocity)} km/h</p>
    <p class="iss"><strong>Units : </strong>${data.units}</p>

    <p class="iss"><strong>Visibility:</strong> ${data.visibility}</p>

    <p class="iss"><strong>Timestamp:</strong> ${new Date(data.timestamp * 1000).toLocaleTimeString()}</p>

    `;

    })

    .catch(err => {

    document.getElementById("iss-data").innerHTML =
    "Unable to load NASA DATA.";

    console.log(err);

    });


}
issData();
   setInterval(issData, 1000);