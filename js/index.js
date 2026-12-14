function partialsCaller(id) {
    $("#" + id).load("pages/partials/" + id + ".html");
}

partialsCaller("menu");
partialsCaller("footer");