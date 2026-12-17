function partialsCaller(id) {
    $("#" + id).load("pages/partials/" + id + ".html");
}

partialsCaller("menu");
partialsCaller("footer");

// ANIMAZIONE MENU
let menuOpen = false;

$("#hamburger").on("click", ()=> {
    $("#menu").animate({ width: "toggle" }, 300);
    if (menuOpen === false) {
        $("#hamburger").animate({ left: "260px" }, 300);
        $("#veil").css("display", "inline");
        menuOpen = true;
    } else {
        $("#hamburger").animate({ left: "20px" }, 300);
        $("#veil").css("display", "none");
        menuOpen = false;
    }
});