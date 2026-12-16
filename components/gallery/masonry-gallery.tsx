import React from "react";

import {
  X
} from "lucide-react";

import imagen_0001 from "@/public/imagen_0001.png";
import imagen_0002 from "@/public/imagen_0002.jpg";
import imagen_0003 from "@/public/imagen_0003.png";
import imagen_0004 from "@/public/imagen_0004.png";
import imagen_0005 from "@/public/imagen_0005.jpg";
import imagen_0006 from "@/public/imagen_0006.png";
import imagen_0007 from "@/public/imagen_0007.png";
import imagen_0008 from "@/public/imagen_0008.png";
import imagen_0009 from "@/public/imagen_0009.png";
import imagen_0010 from "@/public/imagen_0010.jpg";
import imagen_0011 from "@/public/imagen_0011.png";
import imagen_0012 from "@/public/imagen_0012.png";
import imagen_0013 from "@/public/imagen_0013.png";
import imagen_0014 from "@/public/imagen_0014.png";
import imagen_0015 from "@/public/imagen_0015.png";
import imagen_0016 from "@/public/imagen_0016.png";

const images = [
  imagen_0001, imagen_0002, imagen_0003, imagen_0004, imagen_0005, imagen_0006, imagen_0007, imagen_0008, imagen_0009, imagen_0010, imagen_0011, imagen_0012, imagen_0013, imagen_0014, imagen_0015, imagen_0016
];

export default function MasonryGallery() {
  const [selectedImage, setSelectedImage] = React.useState<null|any>(null)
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
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`Ampliar imagen ${index + 1}`}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-primary/5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
              >
                <img
                  src={image}
                  alt={`Image ${index + 1}`}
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
              src={selectedImage}
              alt={`Imagen de galeria`}
              className="max-h-[92vh] max-w-[96vw] rounded-xl object-contain shadow-2xl"
            />
          </div>
        )}
      </dialog>
    </>
  )
}