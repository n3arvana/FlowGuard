const moodOptions = document.querySelectorAll(".mood-option");
const continueBtn = document.getElementById("continueBtn");
const relaxMessage = document.getElementById("relaxMessage");

let selectedMood = null;

moodOptions.forEach(option => {
    option.addEventListener("click", () => {

        const mood = option.dataset.mood;
        selectedMood = mood;

        moodOptions.forEach(o => o.classList.remove("selected"));

        option.classList.add("selected");

        localStorage.setItem("flowguardMood", mood);

        option.classList.add("scale-90");
        setTimeout(() => option.classList.remove("scale-90"), 150);

        relaxMessage.classList.remove("hidden");
        setTimeout(() => relaxMessage.classList.remove("opacity-0"), 50);

        continueBtn.classList.remove("hidden");
    });
});

continueBtn.addEventListener("click", () => {
    window.location.href = "minigame.html";
});
