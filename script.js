const loading = document.getElementById("loading");
const downloadBtn = document.getElementById("downloadBtn");
const qrText = document.getElementById("qrText");
const qrImage = document.getElementById("qrImage");
const generateBtn = document.getElementById("generateBtn");
const themeBtn = document.getElementById("themeBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
generateBtn.addEventListener("click", () => {

    if(qrText.value === ""){
        alert("Please enter some text!");
        return;
    }

    loading.style.display = "block";
    qrImage.style.display = "none";

    setTimeout(() => {

        qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="
        + encodeURIComponent(qrText.value);

        qrImage.style.display = "block";
        loading.style.display = "none";

    },1000);

});

clearBtn.addEventListener("click", () => {

    qrText.value = "";

    qrImage.src = "";

});
qrText.addEventListener("keypress", function(event) {

    if(event.key === "Enter") {

        generateBtn.click();
    

    }

});
downloadBtn.addEventListener("click", () => {

    if(qrImage.src === ""){
        alert("Generate a QR code first!");
        return;
    }

    const link = document.createElement("a");

    link.href = qrImage.src;

    link.download = "QRCode.png";

    link.click();

});
copyBtn.addEventListener("click", () => {

    if(qrText.value === ""){
        alert("Nothing to copy!");
        return;
    }

    navigator.clipboard.writeText(qrText.value);

    alert("Copied to Clipboard!");

});
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent = "☀️ Light Mode";

    }else{

        themeBtn.textContent = "🌙 Dark Mode";

    }

});