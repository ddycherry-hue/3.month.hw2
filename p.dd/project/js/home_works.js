const gmailInput = document.getElementById("gmail_input");
const gmailResult = document.getElementById("gmail_result");
const gmailButton = document.getElementById("gmail_button");

const validGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
    const value = gmailInput.value.trim();
    if (value.length < 3 || validGmail.test(gmailInput.value.trim())) {
        gmailResult.innerText = 'Valid';
        gmailResult.style.color = 'green';
    } else {
        gmailResult.innerText = 'Invalid';
        gmailResult.style.color = 'red';
    }
});

// const childBlock = document.querySelector(".child_block");
//
// let position = 0;
//
// const move = () => {
//     position++;
//     childBlock.style.left = `${position}px`;
//
//     if (position < 447) {
//         requestAnimationFrame(move);
//     }
// };
//
// move();

const childBlock = document.querySelector(".child_block");
const parentBlock = document.querySelector(".parent_block");


let positionX = 0, positionY = 0

const maxWidth = parentBlock.clientWidth - childBlock.offsetWidth;
const maxHeight = parentBlock.clientHeight - childBlock.offsetHeight;


const moveBlock = () => {
    if(positionX < maxWidth && positionY === 0) positionX++
    else if (positionX === maxWidth && positionY < maxHeight) positionY++;
    else if (positionY === maxHeight && positionX > 0) positionX--;
    else if (positionX === 0 && positionY > 0) positionY--;

    childBlock.style.left = `${positionX}px`;
    childBlock.style.top = `${positionY}px`;

    requestAnimationFrame(moveBlock)
}
moveBlock();

const interval = document.querySelector(".interval");
const reset = document.querySelector("#reset");
const stop = document.querySelector("#stop");
const start = document.querySelector("#start");

let counter = 0;
let timer = null;

start.onclick = () => {
    if (timer !== null) return
    timer = setInterval(() => {
        counter++
        interval.textContent = counter;
    }, 500)
}

stop.onclick = () => {
    clearInterval(timer);
    timer = null;
}

reset.onclick = () => {
    clearInterval(timer);
    timer = null;

    counter = 0
    interval.textContent = counter;
}