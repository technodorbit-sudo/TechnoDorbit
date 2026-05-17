import { useEffect, useState } from 'react';

const TransparentLogo = ({ src, alt, style, className }) => {
  const [dataUrl, setDataUrl] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // Remove dark background and soften edges
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i+1];
          const b = data[i+2];
          
          const maxColor = Math.max(r, g, b);
          const lowerThreshold = 25; 
          const upperThreshold = 50; 
          
          if (maxColor < lowerThreshold) {
            data[i+3] = 0; 
          } else if (maxColor < upperThreshold) {
            const ratio = (maxColor - lowerThreshold) / (upperThreshold - lowerThreshold);
            data[i+3] = Math.floor(ratio * 255);
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        setDataUrl(canvas.toDataURL('image/png'));
      } catch (e) {
        console.error("Could not process image for transparency:", e);
      }
    };
  }, [src]);

  return <img src={dataUrl} alt={alt} style={style} className={className} />;
};

export default TransparentLogo;
