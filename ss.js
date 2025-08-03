// Feature 1: Search filter for movie posters
document.querySelector('.search-button').addEventListener('click', function () {
  const searchValue = document.querySelector('.search-input').value.toLowerCase();
  const posters = document.querySelectorAll('.poster');
  
  posters.forEach(poster => {
    const altText = poster.alt?.toLowerCase() || '';
    if (altText.includes(searchValue)) {
      poster.style.display = 'inline';
    } else {
      poster.style.display = 'none';
    }
  });
});

// Feature 2: Banner buttons
document.querySelector('.banner button:nth-child(1)').addEventListener('click', () => {
  alert("🎬 Playing 'Stranger Things' Trailer...");
  window.scrollTo({
    top: document.querySelector('iframe').offsetTop,
    behavior: 'smooth'
  });
});

document.querySelector('.banner button:nth-child(2)').addEventListener('click', () => {
  alert("ℹ️ More info coming soon!");
});

// Optional Feature 3: Add hover scale on movie click (just for fun)
const posters = document.querySelectorAll('.poster');
posters.forEach(poster => {
  poster.addEventListener('click', () => {
    alert("You clicked on a movie poster!");
  });
});


