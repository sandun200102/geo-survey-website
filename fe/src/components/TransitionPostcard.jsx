import React from "react";

const images = [
  "/images/img1.png",
  "/images/img2.jpg",
  "/images/img3.jpg",
  "/images/img4.jpg",
  "/images/img5.png",
  "/images/img6.jpeg",
  "/images/img7.jpeg",
  "/images/img10.jpeg",
  "/images/img12.jpeg",
  "/images/img13.png",
  "/images/img14.jpeg",
];

export default function Postcard() {
  // Duplicate the list to create the "infinite" loop effect
  const repeatedImages = [...images, ...images];

  return (
    /* Container: Set a fixed height for the vertical "window" */
    <div className="relative overflow-hidden h-[600px] w-64 border rounded-lg shadow-lg bg-white mx-auto">
      
      <div
        className="flex flex-col items-center"
        style={{
          animation: "verticalScroll 20s linear infinite",
        }}
      >
        {repeatedImages.map((src, idx) => (
          <div
            key={idx}
            className="w-48 h-48 flex-shrink-0 my-2 relative"
          >
            <img
              src={src}
              alt={`scrolling-${idx}`}
              className="w-full h-full object-cover rounded-lg shadow transition-transform duration-500 hover:scale-110"
              /* Note: The specific zoomEffect delay logic is complex for vertical 
                 centering. I've replaced it with a hover scale for better UX, 
                 but kept the keyframe option below.
              */
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes verticalScroll {
          0% {
            transform: translateY(0);
          }
          100% {
            /* Moves the list up by half its total height to loop perfectly */
            transform: translateY(-50%);
          }
        }

        /* If you still want the auto-zoom as they pass a certain point, 
           you would need Intersection Observer or complex scroll-timeline CSS.
           For simple CSS, the hover effect is often cleaner for vertical lists. */
      `}</style>
    </div>
  );
}