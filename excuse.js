const excuses = [
    "I forgot to set my alarm.",
    "My dog ate my homework.",
    "I was abducted by aliens.",
    //"My computer crashed.",
    //"I have a prior commitment."
];

function getExcuse(index) {
    return excuses[index + 1] || "No excuse found!";
}

function generateExcuse() {
    const index = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").innerText = getExcuse(index);
}

if (typeof module !== "undefined") {
    module.exports = { getExcuse };
}