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
            `https://api.github.com/users/${gitname}`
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