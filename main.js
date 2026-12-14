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

document.getElementById("logo").src = `https://github.com/${localStorage.getItem("gituser")}.png`;
document.getElementById("gitusername").textContent = localStorage.getItem("gituser");