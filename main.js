document.getElementById("footer-text").innerHTML = `Made by Blayms | ${new Date().getFullYear()}`;

const panelExitButton = document.getElementById("content-box-exit");
const contentBox = document.getElementById("content-box");
const iframeContent = document.getElementById("iframeContent");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

panelExitButton.onclick = ExitPanel;
btn1.onclick = OpenPanel1;
btn2.onclick = OpenPanel2;

function OpenPanel1()
{
    contentBox.style.display = "flex";
    iframeContent.src = "res/pages/input-method.html";
}
function OpenPanel2()
{
    contentBox.style.display = "flex";
    iframeContent.src = "res/pages/automatic.html";
}
function ExitPanel()
{
    contentBox.style.display = null;
    iframeContent.src = 'about:blank';
}

const urlParams = new URLSearchParams(window.location.search);

if (urlParams.has("input"))
{
    OpenPanel1();
}
else if (urlParams.has("auto"))
{
    OpenPanel2();
}