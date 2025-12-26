const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const drawer = document.getElementById("myDrawer");

menuBtn.onclick = () => {
    drawer.classList.add("open");
};

closeBtn.onclick = () => {
    drawer.classList.remove("open");
};