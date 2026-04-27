const slotContainer = document.getElementById("slots");

let slots = [];

// create 12 slots
for (let i = 1; i <= 12; i++) {
  let status = Math.random() > 0.5 ? "free" : "booked";

  let slot = {
    id: i,
    status: status
  };

  slots.push(slot);

  let div = document.createElement("div");
  div.classList.add("slot", status);
  div.innerHTML = `🚘 Slot ${i}<br>${status.toUpperCase()}`;

  div.onclick = () => toggleSlot(i, div);

  slotContainer.appendChild(div);
}

// toggle slot
function toggleSlot(id, element) {
  let slot = slots.find(s => s.id === id);

  if (slot.status === "free") {
    slot.status = "booked";
    element.classList.remove("free");
    element.classList.add("booked");
    playSound("booked");
  } else {
    slot.status = "free";
    element.classList.remove("booked");
    element.classList.add("free");
    playSound("free");
  }

  element.innerHTML = `🚘 Slot ${id}<br>${slot.status.toUpperCase()}`;

  updateChart();
}

// sound (safe)
function playSound(type) {
  try {
    let audio = new Audio(type + ".mp3");
    audio.play();
  } catch (e) {
    console.log("Sound not found");
  }
}

// chart
let ctx = document.getElementById("myChart").getContext("2d");

let chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Free", "Booked"],
    datasets: [{
      label: "Slots",
      data: [0, 0]
    }]
  }
});

function updateChart() {
  let free = slots.filter(s => s.status === "free").length;
  let booked = slots.filter(s => s.status === "booked").length;

  chart.data.datasets[0].data = [free, booked];
  chart.update();
}

updateChart();