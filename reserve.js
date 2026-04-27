function reserve() {
    const name = document.getElementById("name").value;
    const car = document.getElementById("car").value;
    const slot = document.getElementById("slot").value;

    if (name === "" || car === "") {
        alert("Please fill all fields");
        return;
    }

    const data = {
        name: name,
        car: car,
        slot: slot
    };

    localStorage.setItem("reservation", JSON.stringify(data));

    alert("Slot Reserved Successfully!");

    window.location.href = "index.html";
}