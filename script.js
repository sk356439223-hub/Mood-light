// Mood Lighting Module (Data Protected Inside)
const moodLighting = (function () {

    // 🔒 PRIVATE ARRAY (global nahi hai — koi access nahi kar sakta)
    const colors = ["lightblue", "lightgreen", "lightcoral", "lightpink", "lavender"];

    let index = 0;

    // Yeh function hi colors ko access kar sakta hai
    function changeMood() {
        document.body.style.backgroundColor = colors[index];

        index++;

        // Loop back to start
        if (index === colors.length) {
            index = 0;
        }
    }

    // Sirf yeh function bahar expose ho raha hai
    return {
        changeMood: changeMood
    };

})();

// Button Event
document.getElementById("moodBtn").addEventListener("click", moodLighting.changeMood);