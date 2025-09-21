const footer = document.getElementById("footer-element");
const startButton = document.getElementById("start-button");
const mainBlock = document.getElementById("main-block");
const clap = document.getElementById("clap");
startButton.onclick = Start;

function Start()
{
    footer.style.display = "none";
    startButton.style.display = "none";

    setInterval(() =>
    {
        mainBlock.style.display = "block";
        clap.play();
        setTimeout(() =>
        {
            mainBlock.style.display = "none";
        }, 100);
    }, 1000);
}