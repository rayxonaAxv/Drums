document.addEventListener("keydown", klaviaturaBasildi);

function klaviaturaBasildi(event) {
  let basilganKlavitura = event.key.toLowerCase();
  switch (basilganKlavitura) {
    case "w":
      kuyla("tom-1");
      break;
    case "a":
      kuyla("tom-2");
      break;
    case "s":
      kuyla("tom-3");
      break;
    case "d":
      kuyla("tom-4");
      break;
    case "j":
      kuyla("kick-bass");
      break;
    case "k":
      kuyla("crash");
      break;
    case "l":
      kuyla("snare");
      break;
  }
  function kuyla(pressedKey) {
    let sounds = new Audio(`sounds/${pressedKey}.mp3`);
    sounds.play();
  }

  function addAnimation(pressedKey) {
    document.querySelector(`.${pressedKey}`).classList.add("pressed");
    setInterval(removePressed, 200);
  }
  function removePressed() {
    document.querySelector(`.${pressedKey}`).classList.remove("pressed");
  }
}
