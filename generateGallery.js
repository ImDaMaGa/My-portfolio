const fs = require('fs');
const path = require('path');

const imagesFolder = './images';
const outputFile = './galleryData.json';

const galleryData = {
    nature: {
        title: "Competencia comunicativa",
        images: fs.readdirSync(imagesFolder)
                  .filter(file => /\.(jpe?g|png|gif)$/i.test(file))
                  .map(file => ({
                      src: path.join('images', file),
                      title: file.split('.')[0],
                      desc: ""
                  }))
    }
};

fs.writeFileSync(outputFile, JSON.stringify(galleryData, null, 2));
console.log(`Gallery data saved to ${outputFile}`);
