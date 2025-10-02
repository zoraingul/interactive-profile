document.getElementById('profileForm').addEventListener('submit', function (e) {
  e.preventDefault();
  validation();
});

function validation() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const age = parseInt(document.getElementById('age').value);
  const profilePicture = document.getElementById('profile-picture').value.trim();

  if (name === '') {
    alert("Name is not entered");
    return;
  }
  if (!email.includes('@')) {
    alert('Please enter a valid email');
    return;
  }
  if (age < 18) {
    alert('Age should be 18 or more');
    return;
  }
  if (!(profilePicture.endsWith('.png') || profilePicture.endsWith('.jpg'))) {
    alert('Picture format is not correct');
    const picture = profilePicture || 'https://via.placeholder.com/120';
    return;
  }

  const card = document.getElementById('profileCard');
  card.innerHTML = `
    <img src="${profilePicture || picture}" alt="Profile Picture">
    <h3>${name}</h3>
    <p>Email: ${email}</p>
    <p>Age: ${age}</p>
  `;

  card.classList.remove('hidden');
  setTimeout(() => card.classList.add('show'), 100);
}

const themeButton = document.querySelector('.theme-btn');
const styleButton = document.querySelector('.style-btn');
const moveButton = document.querySelector('.move-btn');
const resetButton = document.querySelector('.reset-btn')

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

styleButton.addEventListener('click', () => {
  const card = document.getElementById('profileCard');
  if (card.classList.contains('hidden')) {
    alert("Please create a profile first!");
    return;
  }

  const colors = ['#fce4ec', '#e3f2fd', '#e8f5e9', '#fff3e0'];
  const randomIndex = Math.floor(Math.random() * colors.length);
  card.style.backgroundColor = colors[randomIndex];
});

moveButton.addEventListener('click', () => {
  const img = document.querySelector('#profileCard img');
  if (!img) {
    alert("Please create a profile first!");
    return;
  }

  const randomX = Math.random() * 100 - 50;
  const randomY = Math.random() * 100 - 50;
  const randomRotate = Math.random() * 360;

  img.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;

  setTimeout(() => {
    img.style.transform = 'translate(0, 0) rotate(0deg)';
  }, 1000);
});

resetButton.addEventListener('click' , () =>
{
    document.getElementById('profileForm').reset();
    document.getElementById('profileCard').classList.add('hidden');
})
