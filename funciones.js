
function upDate(previewPic) {

    console.log("El mouse está sobre una imagen");

    console.log(previewPic.alt);
    console.log(previewPic.src);

    document.getElementById("imagen").innerHTML = previewPic.alt;

    document.getElementById("imagen").style.backgroundImage =
        "url('" + previewPic.src + "')";
}
