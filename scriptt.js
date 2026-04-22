function blendSurname() {
  const surname = document.getElementById("surname").value;
  const font = document.getElementById("font").value;

  const sequential = document.getElementById("sequential").checked;
  const random = document.getElementById("random").checked;
  const reverse = document.getElementById("reverse").checked;

  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < surname.length; i++) {
    const letter = document.createElement("span");
    letter.textContent = surname[i];
    letter.style.fontFamily = font;

    if (sequential) {
      letter.style.position = "absolute";
      letter.style.left = (15 * (i + 1)) + "px";
      letter.style.top = (15 * (i + 1)) + "px";
    } else if (reverse) {
      letter.style.position = "absolute";
      letter.style.left = (15 * (surname.length - i)) + "px";
      letter.style.top = (15 * (surname.length - i)) + "px";
    } else if (random) {
      letter.style.position = "absolute";
      letter.style.left = Math.floor(Math.random() * 300) + "px";
      letter.style.top = Math.floor(Math.random() * 100) + "px";
    }

    output.appendChild(letter);
  }
}