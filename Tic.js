let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#Reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true;
let movesPlayed = 0;

const winPatterns = [[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

const resetGame = () => {
    turn0 = true;
    movesPlayed = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (box.disabled) return;
        const mark = turn0 ? "O" : "X";
        box.innerText = mark;
        box.setAttribute("aria-label", mark + ", row " + (Math.floor(index / 3) + 1) + ", column " + ((index % 3) + 1));
        box.disabled = true;
        turn0 = !turn0;
        movesPlayed++;
        if (!checkWinner() && movesPlayed === boxes.length) showDraw();
    });
});

const disabledBoxes = () => boxes.forEach((box) => { box.disabled = true; });

const enableBoxes = () => boxes.forEach((box, index) => {
    box.disabled = false;
    box.innerText = "";
    box.setAttribute("aria-label", "Row " + (Math.floor(index / 3) + 1) + ", column " + ((index % 3) + 1));
});

const showWinner = (winner) => {
    msg.innerText = "Congratulations, winner is " + winner;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

const showDraw = () => {
    msg.innerText = "It's a draw!";
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

const checkWinner = () => {
    for (const pattern of winPatterns) {
        const [first, second, third] = pattern.map((index) => boxes[index].innerText);
        if (first && first === second && second === third) {
            showWinner(first);
            return true;
        }
    }
    return false;
};

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
