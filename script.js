let currentModalSlide = 0;
let currentGallery = null;
let galleryData = {}; // will be filled from JSON

fetch('galleryData.json')
  .then(response => response.json())
  .then(data => {
      galleryData = data;
      console.log('Gallery data loaded:', galleryData);
      // optional: initialize gallery cards if needed
  })
  .catch(err => console.error('Error loading gallery data:', err));
