// src/components/ImageGallery.jsx
import React, { useState } from 'react';

export default function ImageGallery({ baseUrl, images = [], titleOnImage }) {
  const [idx, setIdx] = useState(0);
  if (!images || images.length === 0) {
    return (
      <div className="h-40 bg-gray-100 flex items-center justify-center text-gray-500">
        No images
      </div>
    );
  }

  const current = images[idx];
  return (
    <div className="w-full">
      <div className="relative h-48 bg-gray-100 overflow-hidden rounded">
        <img src={`${baseUrl}/${current}`} alt={current} className="w-full h-full object-cover" onError={(e)=>{e.target.src='/default-dest.jpg'}} />
        {titleOnImage && <div className="absolute left-3 bottom-3 bg-black/50 text-white px-2 py-1 rounded text-sm">{titleOnImage}</div>}
      </div>

      {images.length > 1 && (
        <div className="mt-2 flex gap-2 justify-center">
          {images.map((im, i) => (
            <button key={im} onClick={()=>setIdx(i)} className={`w-10 h-10 rounded overflow-hidden border ${i===idx?'border-primary':'border-gray-200'}`}>
              <img src={`${baseUrl}/${im}`} alt={im} className="w-full h-full object-cover" onError={(e)=>{e.target.src='/default-dest.jpg'}} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
