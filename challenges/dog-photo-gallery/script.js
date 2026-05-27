const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const photosList = document.getElementById('photos');

loadBtn.addEventListener('click', () => {
  fetch('https://dog.ceo/api/breeds/image/random')
    .then(response => {
      if (!response.ok) throw new Error('Network problem');
      return response.json();
    })
    .then(data => {
      const li = document.createElement('li');
      const img = document.createElement('img');
      img.src = data.message;
      img.alt = 'Random dog';
      li.appendChild(img);
      photosList.appendChild(li);
    })
    .catch(error => {
      console.error(error);
      alert('Failed to load dog picture 😢');
    });
});

clearBtn.addEventListener('click', () => {
  photosList.innerHTML = '';
});