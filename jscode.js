<script>

function openAboutVideo() {

    const modal = document.getElementById("aboutVideoModal");

    const video = document.getElementById("aboutVideo");

    modal.style.display = "flex";

    video.play();

}


function closeAboutVideo() {

    const modal = document.getElementById("aboutVideoModal");

    const video = document.getElementById("aboutVideo");

    video.pause();

    video.currentTime = 0;

    modal.style.display = "none";

}

</script>