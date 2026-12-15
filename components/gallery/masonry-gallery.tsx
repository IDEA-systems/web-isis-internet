import React from "react";

import { 
  X 
} from "lucide-react";

type Image = {
  src: string;
  alt: string;
}

const gallery: Image[] = [
  { src: "/imagen_0001.png", alt: "Fotografía de la galería de ISIS Internet 1" },
  { src: "/imagen_0002.jpg", alt: "Fotografía de la galería de ISIS Internet 2" },
  { src: "/imagen_0003.png", alt: "Fotografía de la galería de ISIS Internet 3" },
  { src: "/imagen_0004.png", alt: "Fotografía de la galería de ISIS Internet 4" },
  { src: "/imagen_0005.jpg", alt: "Fotografía de la galería de ISIS Internet 5" },
  { src: "/imagen_0006.png", alt: "Fotografía de la galería de ISIS Internet 6" },
  { src: "/imagen_0007.png", alt: "Fotografía de la galería de ISIS Internet 7" },
  { src: "/imagen_0008.png", alt: "Fotografía de la galería de ISIS Internet 8" },
  { src: "/imagen_0009.png", alt: "Fotografía de la galería de ISIS Internet 9" },
  { src: "/imagen_0010.jpg", alt: "Fotografía de la galería de ISIS Internet 10" },
  { src: "/imagen_0011.png", alt: "Fotografía de la galería de ISIS Internet 11" },
  { src: "/imagen_0012.png", alt: "Fotografía de la galería de ISIS Internet 12" },
  { src: "/imagen_0013.png", alt: "Fotografía de la galería de ISIS Internet 13" },
  { src: "/imagen_0014.png", alt: "Fotografía de la galería de ISIS Internet 14" },
  { src: "/imagen_0015.png", alt: "Fotografía de la galería de ISIS Internet 15" },
  { src: "/imagen_0016.png", alt: "Fotografía de la galería de ISIS Internet 16" },
];

export default function MasonryGallery() {
  const [selectedImage, setSelectedImage] = React.useState<Image | null>(null)
  const dialogRef = React.useRef<HTMLDialogElement>(null)

  React.useEffect(() => {
    if (selectedImage) {
      dialogRef.current?.showModal()
    }
  }, [selectedImage])

  return (
    <>
      <section aria-label="Galería de nuestro equipo" className="bg-white px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`Ampliar imagen ${index + 1}`}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-primary/5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="block h-auto w-full grayscale transition duration-500 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-visible:grayscale-0"
                />
                <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-primary/65 via-transparent to-transparent p-5 text-sm font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  Ver imagen
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <dialog
        ref={dialogRef}
        aria-label="Imagen ampliada"
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close()
          }
        }}
        className="m-auto max-h-[92vh] max-w-[96vw] overflow-visible border-0 bg-transparent p-0 backdrop:bg-primary/90"
      >
        {selectedImage && (
          <div className="relative">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar imagen ampliada"
              className="absolute -right-3 -top-3 z-10 grid size-11 place-items-center rounded-full bg-white text-primary shadow-lg transition hover:bg-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X aria-hidden="true" size={22} />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[92vh] max-w-[96vw] rounded-xl object-contain shadow-2xl"
            />
          </div>
        )}
      </dialog>
    </>
  )
}