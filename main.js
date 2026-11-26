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