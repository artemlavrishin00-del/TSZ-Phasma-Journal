const rooms = [
    "Ванна В",
    "Корідор В",
    "Спальня В",
    "Зел. комната",
    "Корідор Н",
    "Спальня Н",
    "Вітальня",
    "Кухня",
    "Басейн",
    
];




const rouletteList = document.getElementById("rouletteList");
const info = document.getElementById("info");

const names = Object.keys(ghosts);

for (let i = 0; i < 5; i++) {

    names.forEach(name => {

        const div = document.createElement("div");

        div.className = "roulette-item";

        div.textContent = name;

        rouletteList.appendChild(div);

    });

}
const roomRouletteList = document.getElementById("roomRouletteList");

for (let i = 0; i < 5; i++) {

    rooms.forEach(room => {

        const div = document.createElement("div");

        div.className = "roulette-item";

        div.textContent = room;

        roomRouletteList.appendChild(div);

    });

}

const spinBtn = document.getElementById("spinBtn");

let spinning = false;

spinBtn.onclick = () => {

    if (spinning) return;

    spinning = true;

    const ghostWinner = Math.floor(Math.random() * names.length);
const roomWinner = Math.floor(Math.random() * rooms.length);

const pointerOffset = 4;

const selectedGhost = (ghostWinner + pointerOffset) % names.length;
const selectedRoom = (roomWinner + pointerOffset) % rooms.length;

const ghostOffset = ((names.length * 3) + ghostWinner) * 60;
const roomOffset = ((rooms.length * 3) + roomWinner) * 60;

rouletteList.style.transform =
    `translateY(-${ghostOffset}px)`;

roomRouletteList.style.transform =
    `translateY(-${roomOffset}px)`;

    setTimeout(() => {
        localStorage.setItem("rouletteGhost", names[selectedGhost]);
localStorage.setItem("rouletteRoom", rooms[selectedRoom]);

const ghost = ghosts[names[selectedGhost]];

        info.innerHTML = `
<h1>${names[selectedGhost]}</h1>

<hr>

<p>${ghost.description}</p>

<div class="ghost-details">

    <div class="evidence-box">

        <h3>Улики</h3>

        <div class="evidence-list">
            ${ghost.evidence.map(e => `<div class="evidence-item">${e}</div>`).join("")}
        </div>

    </div>

    <img class="ghost-photo" src="${ghost.image}" alt="${names[selectedGhost]}">

</div>
`;
        
        spinning = false;

    }, 6000);

};
const genderText = document.getElementById("genderText");
const genderArrow = document.getElementById("genderArrow");
const ageInput = document.getElementById("ageInput");

let gender = localStorage.getItem("playerGender") || "Чоловік";

genderText.textContent = gender;

genderArrow.onclick = () => {

    gender = gender === "Чоловік"
        ? "Жінка"
        : "Чоловік";

    genderText.textContent = gender;

    localStorage.setItem("playerGender", gender);

};

ageInput.value = localStorage.getItem("playerAge") || "";

function saveAge() {

    let age = Number(ageInput.value);

    if (isNaN(age)) return;

    if (age < 18) age = 18;
    if (age > 80) age = 80;

    ageInput.value = age;

    localStorage.setItem("playerAge", age);

}

// По Enter
ageInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        saveAge();

        ageInput.blur(); // убрать курсор

    }

});
ageInput.addEventListener("blur", saveAge);