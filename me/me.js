function showMessage() {
  const textArea = document.getElementById("secret-text");
  textArea.textContent = "aiから少しづつ教えてもらってます....";
}

const sheet = document.getElementById('bottomSheet');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');


function openSheet() {
  sheet.classList.add('is-open');
}

function closeSheet() {
  sheet.classList.remove('is-open');
}

openBtn.addEventListener('click', openSheet);
closeBtn.addEventListener('click', closeSheet);
