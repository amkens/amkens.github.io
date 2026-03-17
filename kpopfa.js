function openViewer(img) {

    const viewer = document.getElementById("viewer");
    const viewerImg = document.getElementById("viewer-img");

    viewer.style.display = "flex";
    viewerImg.src = img.src;

}

function closeViewer() {

    document.getElementById("viewer").style.display = "none";

}