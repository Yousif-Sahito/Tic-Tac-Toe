const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createElement() {
    const classes = new Set(["hide"]);
    return {
        innerText: "", disabled: false, attributes: {}, listeners: {},
        classList: {
            add(name) { classes.add(name); },
            remove(name) { classes.delete(name); },
            contains(name) { return classes.has(name); },
        },
        addEventListener(event, callback) { this.listeners[event] = callback; },
        setAttribute(name, value) { this.attributes[name] = value; },
        click() { if (!this.disabled) this.listeners.click(); },
    };
}

function loadGame() {
    const boxes = Array.from({ length: 9 }, createElement);
    const elements = { "#Reset-btn": createElement(), "#new-btn": createElement(), ".msg-container": createElement(), "#msg": createElement() };
    const document = { querySelectorAll: () => boxes, querySelector: (selector) => elements[selector] };
    const script = fs.readFileSync(path.join(__dirname, "..", "Tic.js"), "utf8");
    vm.runInNewContext(script, { document });
    return { boxes, elements };
}

test("announces a draw when all cells are filled without a winner", () => {
    const { boxes, elements } = loadGame();
    for (const index of [0, 1, 2, 4, 3, 5, 7, 6, 8]) boxes[index].click();
    assert.equal(elements["#msg"].innerText, "It's a draw!");
    assert.equal(elements[".msg-container"].classList.contains("hide"), false);
    assert.ok(boxes.every((box) => box.disabled));
});

test("announces the winner and disables the board", () => {
    const { boxes, elements } = loadGame();
    for (const index of [0, 3, 1, 4, 2]) boxes[index].click();
    assert.match(elements["#msg"].innerText, /winner is O/);
    assert.ok(boxes.every((box) => box.disabled));
});

test("reset clears the board and restores accessible labels", () => {
    const { boxes, elements } = loadGame();
    boxes[0].click();
    elements["#Reset-btn"].click();
    assert.equal(boxes[0].innerText, "");
    assert.equal(boxes[0].disabled, false);
    assert.equal(boxes[0].attributes["aria-label"], "Row 1, column 1");
    assert.equal(elements[".msg-container"].classList.contains("hide"), true);
});
