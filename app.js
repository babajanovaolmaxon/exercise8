// Elementlarni tanlab olish
const title = document.getElementById('title');
const button = document.getElementById('changeBtn');

// Tugmani bosganda sodir bo'ladigan voqea
button.addEventListener('click', function() {
    title.textContent = "DOM manipulyatsiyasi muvaffaqiyatli!";
    title.style.color = "blue";
});
