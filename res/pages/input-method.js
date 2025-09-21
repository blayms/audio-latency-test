
const footer = document.getElementById("footer-element");
const startButton = document.getElementById("start-button");
const mainBlock = document.getElementById("main-block");
const countdownText = document.getElementById("countdown-text");
const results = document.getElementById("results");
const resultsDesc = document.getElementById("results-desc");
const clap = document.getElementById("clap");
const header = document.getElementById("header");
const instructions = document.getElementById("instructions");
let startTimer = 2;
let clapCount = 0;
let timeToPress = false;
let timers = [0, 0, 0, 0, 0];
let currentClapTime = null;
startButton.onclick = Start;
function Start()
{
    footer.style.display = "none";
    startButton.style.display = "none";
    countdownText.style.display = "block";
    document.addEventListener('keydown', OnInput);
    document.addEventListener('mousedown', OnInput);
    document.addEventListener('touchstart', OnInput);
    const countdownInterval = setInterval(() =>
    {
        countdownText.textContent = `Starting in ${startTimer} seconds...`;
        startTimer--;
        if (startTimer < 0)
        {
            clearInterval(countdownInterval)
            countdownText.style.display = "none";
            currentClapTime = new Date();
            const claps = setInterval(() =>
            {
                if (clapCount >= 6)
                {
                    clearInterval(claps);
                    results.style.display = "block";
                    header.style.display = "none";
                    instructions.style.display = "none";
                    const [min, max, avg] = CalculateValues(timers);
                    currentClapTime = null;
                    let summary = "";
                    for (let i = 0; i < 5; i++)
                    {
                        summary += `<br>#${i + 1}: ${timers[i]}ms`;
                    }

                    resultsDesc.innerHTML = `Lowest (#${min + 1}): ${timers[min]}ms<br>Highest (#${max + 1}): ${timers[max]}ms<br>Avg. Time: ${avg}ms<br><br>All:${summary}`;
                }
                else
                {
                    mainBlock.style.display = "block";
                    currentClapTime = new Date();
                    clap.play();
                    timeToPress = true;
                    setTimeout(() =>
                    {
                        mainBlock.style.display = "none";
                        timeToPress = false;
                    }, 100);
                }
            }, 1000);
        }
    }, 1000);
}

function OnInput(event)
{
    if (startTimer < 0 && currentClapTime != null)
    {
        clapCount++;
        if (clapCount > 1) // Skip the first
        {
            timers[clapCount - 2] = new Date().getTime() - currentClapTime.getTime();
        }
        event.preventDefault();
    }
}

function CalculateValues(intarr)
{
    let minIndex = 0;
    let maxIndex = 0;
    let sum = 0;

    for (let i = 0; i < intarr.length; i++)
    {
        if (intarr[i] < intarr[minIndex])
        {
            minIndex = i;
        }

        if (intarr[i] > intarr[maxIndex])
        {
            maxIndex = i;
        }

        sum += intarr[i];
    }

    const avg = intarr.length > 0 ? sum / intarr.length : 0;

    return [minIndex, maxIndex, avg.toFixed(4)];
}