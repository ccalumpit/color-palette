const generatorBtn = document.getElementById("generator-btn");
const paletteCont = document.querySelector(".palette-cont");

generatorBtn.addEventListener("click", generatePalette);

function generatePalette(){
    const colors = [];
    for(let i = 0;i<5;i++){
        colors.push(generateRandomColor());
    }

    updateColorPalette(colors);
}

function generateRandomColor(){
    const letters = "0123456789ABCDEF";
    let color = "#";
    for(let i = onabort; i<6;i++){
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updateColorPalette(colors){
    const colorBoxes = document.querySelectorAll(".color-box");


    colorBoxes.forEach((box, index)=>{
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-val");


        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    })
}

paletteCont.addEventListener("click", (e)=>{
    const copyBtn = e.target.closest(".copy-btn");

    if (copyBtn){
        const hexElement = copyBtn.previousElementSibling; //element only
        const hexValue = hexElement? hexElement.textContent : "";
        console.log("Copy button clicked for color: ", hexValue);

        navigator.clipboard.writeText(hexValue).then(()=>{
            const icon = copyBtnEl.querySelector("i");
            if(icon) showCopySuccess(icon);
        }).catch(err =>{
            console.log("Failed to copy hex code: ", err)
        })
        return;
    }
    const colorDiv = e.target.closest(".color");

    if(colorDiv){
        const colorInfo = colorDiv.nextElementSibling;
        const hexElement = colorInfo? colorInfo.querySelector(".hex-val"): null;
        const hexValue = hexElement? hexElement.textContent : "";

        console.log("Color div clicked for color: ", hexValue);
        navigator.clipboard.writeText(hexValue).then(()=>{
            const copyBtnEl = colorInfo? colorInfo.querySelector(".copy-btn") : null;
            if(copyBtnEl) showCopySuccess(copyBtnEl);    
        }).catch(err =>{
            console.log("Failed to copy text: ", err)
        })
        return;
    }
});

function showCopySuccess(element){
    if(!element) return;
    //remove "far fa-copy"
    element.classList.remove("far", "fa-copy");
    //add "fa-solid fa-check"
    element.classList.add("fa-solid", "fa-check");
    element.style.color = "green";

    setTimeout(()=> {
        element.classList.remove("fa-solid", "fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = "black";
    }, 1500)
}