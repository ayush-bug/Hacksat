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
          //  `https://api.github.com/users/${gitname}`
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

const terminalForm = document.getElementById("cmd");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

let commandHistory = [];
let historyIndex = -1;



if (!terminalForm || !terminalInput || !terminalOutput) {
    console.error("Terminal HTML elements not found. Check your IDs.");
}




function print(text, className = "terminal-line") {

    const line = document.createElement("p");

    line.className = className;
    line.textContent = text;

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}



async function executeCommand(command) {

    const args = command.trim().split(/\s+/);
    const cmd = args[0].toLowerCase();

    if (!cmd) {
        return;
    }

    print(`${gitname}:~$ ${command}`, "terminal-info");


    
    if (cmd === "help") {

        print("AVAILABLE COMMANDS:");
        print("help");
        print("about");
        print("github");
        print("iss");
        print("date");
        print("whoami");
        print("echo");
        print("clear");
        print("version");

    }

    else if (cmd === "about") {

        print("Hacksat : a goated dashboard for devlopers ");
        print("IN future will add more satellite data ");
        print("and also a ai based chatbot to solve your problems ");

    }


    else if (cmd === "github") {

        const username = localStorage.getItem("gituser");

        if (!username) {

            print("No GitHub username saved.", "terminal-error");

        }

        else {

            try {

                const response = await fetch(
                    `https://api.github.com/users/${encodeURIComponent(username)}`
                );

                if (!response.ok) {
                    throw new Error("GitHub API error");
                }

                const user = await response.json();

                print(`Username: ${user.login}`);
                print(`Name: ${user.name || "Not available"}`);
                print(`Repositories: ${user.public_repos}`);
                print(`Followers: ${user.followers}`);
                print(`Location: ${user.location || "Not available"}`);

            }

            catch (error) {

                print("Unable to fetch GitHub data.", "terminal-error");
                console.error(error);

            }

        }

    }


    else if (cmd === "iss") {

        try {

            print("Connecting to ISS satellite...");

            const response = await fetch(
                "https://api.wheretheiss.at/v1/satellites/25544"
            );

            if (!response.ok) {
                throw new Error("ISS API error");
            }

            const data = await response.json();

            print(`Satellite: ${data.name}`);
            print(`Latitude: ${data.latitude.toFixed(2)}°`);
            print(`Longitude: ${data.longitude.toFixed(2)}°`);
            print(`Altitude: ${data.altitude.toFixed(2)} km`);
            print(`Velocity: ${Math.round(data.velocity)} km/h`);
            print(`Visibility: ${data.visibility}`);
            print(`Footprint: ${data.footprint.toFixed(2)} km`);

        }

        catch (error) {

            print("Unable to connect to ISS API.", "terminal-error");
            console.error(error);

        }

    }


    else if (cmd === "date") {

        print(new Date().toLocaleString("en-IN"));

    }



    else if (cmd === "whoami") {

        print(`curently logged as ${gitname}`);
        print("Access level: PUBLIC");

    }


    else if (cmd === "echo") {

        print(command.substring(4).trim());

    }

    else if (cmd === "version") {

        print("Hacksat v0.0.1");

    }


    else if (cmd === "clear") {

        terminalOutput.innerHTML = "";

    }



    else {

        print(`Command not found: ${cmd}`, "terminal-error");
        print("Type 'help' to see available commands.");

    }

}




if (terminalForm && terminalInput && terminalOutput) {

    terminalForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const command = terminalInput.value.trim();

        if (!command) {
            return;
        }

        commandHistory.push(command);

        historyIndex = commandHistory.length;

        terminalInput.value = "";

        await executeCommand(command);

    });




    terminalInput.addEventListener("keydown", function (event) {

        if (event.key === "ArrowUp") {

            event.preventDefault();

            if (historyIndex > 0) {

                historyIndex--;

                terminalInput.value = commandHistory[historyIndex];

            }

        }

        else if (event.key === "ArrowDown") {

            event.preventDefault();

            if (historyIndex < commandHistory.length - 1) {

                historyIndex++;

                terminalInput.value = commandHistory[historyIndex];

            }

            else {

                historyIndex = commandHistory.length;

                terminalInput.value = "";

            }

        }

    });

}
