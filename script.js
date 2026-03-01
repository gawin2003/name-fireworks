const friends = ["소진🩷", "민주❤️", "영주❤️", "쁘락대장❤️", "손깐❤️", "채연❤️"];
const family = ["엄마사랑해🩷", "아빠사랑해🩷", "언니❤️"]
const partner = ["mundi🤍😛"]
const params = new URLSearchParams(window.location.search);
const groupName = params.get("group");
let currentList;
if (groupName === "family") {
    currentList = family;
} else if (groupName === "partner") {
    currentList = partner;
} else {
    currentList = friends;
}
document.addEventListener("click", function (event) {
    const x = event.clientX;
    const y = event.clientY;
    const randomIndex = Math.floor(Math.random() * currentList.length);
    const randomName = currentList[randomIndex];
    const newText = document.createElement("div");
    newText.innerText = randomName;
    newText.className = "firework-text";
    newText.style.left = x + "px";
    newText.style.top = y + "px";
    document.body.appendChild(newText);
    setTimeout(function () {
        newText.remove();
    }, 500);
});
