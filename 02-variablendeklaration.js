const buttonA = document.querySelector("#button_A");
const headingA = document.querySelector("#heading_A");

let count = 1;

buttonA.onclick = () => {
    buttonA.textContent = "versuchen Sie es erneut";
    headingA.textContent = `${count} Klicks bisher`;
    count += 1;
}