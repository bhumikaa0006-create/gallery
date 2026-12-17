import React from "react";
import {useState} from "react";

import smallimg1 from "./images/small/simg1.jpg";
import smallimg2 from "./images/small/simg2.jpg";
import smallimg3 from "./images/small/simg3.jpg";
import smallimg4 from "./images/small/simg4.jpg";
import smallimg5 from "./images/small/simg5.jpg";
import smallimg6 from "./images/small/simg6.jpg";
import smallimg7 from "./images/small/simg7.jpg";
import smallimg8 from "./images/small/simg8.jpg";
import smallimg9 from "./images/small/simg9.jpg";
import smallimg10 from "./images/small/simg10.jpg";
import smallimg11 from "./images/small/simg11.jpg";
import smallimg12 from "./images/small/simg12.jpg";
import smallimg13 from "./images/small/simg13.jpg";
import smallimg14 from "./images/small/simg14.jpg";
import smallimg15 from "./images/small/simg15.jpg";
import smallimg16 from "./images/small/simg16.jpg";

import largeimg1 from "./images/large/img1.jpg";
import largeimg2 from "./images/large/img2.jpg";
import largeimg3 from "./images/large/img3.jpg";
import largeimg4 from "./images/large/img4.jpg";
import largeimg5 from "./images/large/img5.jpg";
import largeimg6 from "./images/large/img6.jpg";
import largeimg7 from "./images/large/img7.jpg";
import largeimg8 from "./images/large/img8.jpg";
import largeimg9 from "./images/large/img9.jpg";
import largeimg10 from "./images/large/img10.jpg";
import largeimg11 from "./images/large/img11.jpg";
import largeimg12 from "./images/large/img12.jpg";
import largeimg13 from "./images/large/img13.jpg";
import largeimg14 from "./images/large/img14.jpg";
import largeimg15 from "./images/large/img15.jpg";
import largeimg16 from "./images/large/img16.jpg";

const images = [
  { small: smallimg1, large: largeimg1 },
  { small: smallimg2, large: largeimg2 },
  { small: smallimg3, large: largeimg3 },
  { small: smallimg4, large: largeimg4 },
  { small: smallimg5, large: largeimg5 },
  { small: smallimg6, large: largeimg6 },
  { small: smallimg7, large: largeimg7 },
  { small: smallimg8, large: largeimg8 },
  { small: smallimg9, large: largeimg9 },
  { small: smallimg10, large: largeimg10 },
  { small: smallimg11, large: largeimg11 },
  { small: smallimg12, large: largeimg12 },
  { small: smallimg13, large: largeimg13 },
  { small: smallimg14, large: largeimg14 },
  { small: smallimg15, large: largeimg15 },
  { small: smallimg16, large: largeimg16 },
];

function App() {

  const [selectedImage, setSelectedImage] = useState(null);

  const previousIndex =
  selectedImage === 0
    ? images.length - 1
    : selectedImage - 1;

const nextIndex =
  selectedImage === images.length - 1
    ? 0
    : selectedImage + 1;

  return (
    <div className="gallery">
     {images.map((image, index) => (
  <img
    key={index}
    src={image.small}
    alt={`Gallery ${index + 1}`}
    onClick={() => setSelectedImage(index)}
  />
))}

     {selectedImage !== null && (
  <div className="modal">

    <button
      className="close"
      onClick={() => setSelectedImage(null)}
    >
      ×
    </button>

   <div className="image-preview">
  <img
    src={images[previousIndex].small}
    alt="Previous"
  />

  <button
    className="prev"
    onClick={() => setSelectedImage(previousIndex)}
  >
    ←
  </button>
</div>

    <img
      className="large-image"
      src={images[selectedImage].large}
      alt={`Selected ${selectedImage + 1}`}
    />

   <div className="image-preview">
  <img
    src={images[nextIndex].small}
    alt="Next"
  />

  <button
    className="next"
    onClick={() => setSelectedImage(nextIndex)}
  >
    →
  </button>
</div>

  </div>
)}
    </div>
  );
}

export default App;