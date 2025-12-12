function updateClock(){
    const now = new Date();

    const hours = now.getHours().toString().padStart(2, 0);
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const seconds = now.getSeconds().toString().padStart(2, 0);

    const displayDate = `${hours}:${minutes}:${seconds}`;

    document.getElementById('clock').innerHTML = displayDate;

    // Date

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const dateStr = now.toDateString("en-US", options);

    document.getElementById('date').textContent = dateStr;

}

setInterval(updateClock, 1000);
updateClock();