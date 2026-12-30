import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiX, FiMaximize2, FiArrowLeft, FiArrowRight } from "react-icons/fi";

const galleryImages = [
  { src: "/images/gallery/gallery-table.webp", title: "Freshly served", alt: "Classic cheeseburger and crispy chicken burger on a casual dining table" },
  { src: "/images/gallery/gallery-grill.webp", title: "On the grill", alt: "Freshly seared burger patties on a hot flat-top grill" },
  { src: "/images/gallery/gallery-close.webp", title: "A closer look", alt: "Close-up of a burger with jalapeño slices and creamy chipotle sauce" },
  { src: "/images/gallery/gallery-share.webp", title: "Good food to share", alt: "Three different burgers on paper wraps with lavender napkins" },
];

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const location = useLocation();
  const isGalleryRoute = location.pathname === "/gallery";
  const show = index => { setSelected(index); dialog.current.showModal(); };
  const move = offset => setSelected(index => (index + offset + galleryImages.length) % galleryImages.length);
  const onKey = event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
  };

  return (
    <section id="gallery" className="section gallery-section">
      <div className="shell">
        <div className="section-heading gallery-heading">
          <div><h2>From grill to table.</h2><p>A closer look at the burgers, bold flavors and moments worth sharing.</p></div>
          <Link className="text-link" to="/menu">Explore the menu <FiArrowRight /></Link>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((photo, i) => (
            <button className="gallery-tile" key={photo.src} aria-label={"View " + photo.title} onClick={() => show(i)}>
              <img src={photo.src} alt={photo.alt} width="1200" height="900" loading={isGalleryRoute ? "eager" : "lazy"} decoding="async" />
              <div className="gallery-caption"><span>{photo.title}</span><span className="gallery-expand"><FiMaximize2 aria-hidden="true" /></span></div>
            </button>
          ))}
        </div>
        <p className="gallery-note">AI-generated food photography for the Burger Hut concept.</p>
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Gallery image preview" onClose={() => setSelected(null)} onKeyDown={onKey} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <button autoFocus aria-label="Close image preview" className="icon-button close-lightbox" onClick={() => dialog.current.close()}><FiX /></button>
        {selected !== null && <><img src={galleryImages[selected].src} alt={galleryImages[selected].alt} /><div className="lightbox-controls"><button aria-label="Previous image" className="icon-button" onClick={() => move(-1)}><FiArrowLeft /></button><span>{selected + 1} / {galleryImages.length}</span><button aria-label="Next image" className="icon-button" onClick={() => move(1)}><FiArrowRight /></button></div></>}
      </dialog>
    </section>
  );
};
export default Gallery;

