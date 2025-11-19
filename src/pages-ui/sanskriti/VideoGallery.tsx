'use client';

import { useState } from 'react';
import { X, Play } from 'lucide-react';

const videos = [
  {
    url: 'https://www.youtube.com/embed/3yq1K4Kolvc?si=D9CSMh63uXL0iFUW',
    title: 'Sanskriti Video 1',
    thumbnail: 'https://img.youtube.com/vi/3yq1K4Kolvc/maxresdefault.jpg',
  },
  {
    url: 'https://www.youtube.com/embed/670pLic440k?si=N3IDaDcoYDvkATNx',
    title: 'Sanskriti Video 2',
    thumbnail: 'https://img.youtube.com/vi/670pLic440k/maxresdefault.jpg',
  },
  {
    url: 'https://www.youtube.com/embed/GIcgfIF7ZK4?si=BCGH4XUMV49RKnLK',
    title: 'Sanskriti Video 3',
    thumbnail: 'https://img.youtube.com/vi/GIcgfIF7ZK4/maxresdefault.jpg',
  },
  {
    url: 'https://www.youtube.com/embed/W-IuJvre8s4?si=Lbx6xoNRj9Ssk5rF',
    title: 'Sanskriti Video 4',
    thumbnail: 'https://img.youtube.com/vi/W-IuJvre8s4/maxresdefault.jpg',
  },
  {
    url: 'https://www.youtube.com/embed/YT_w-tC9ONM?si=kRTeW_KsFVV2l70B',
    title: 'Sanskriti Video 5',
    thumbnail: 'https://img.youtube.com/vi/YT_w-tC9ONM/maxresdefault.jpg',
  },
];

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);

  const openVideo = (index: number) => {
    setSelectedVideo(index);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <>
      <section id="video-gallery" className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-marcellus text-heading mb-3 tracking-tight">
              Video Gallery
            </h2>
            <div className="w-20 h-0.5 bg-primary/20 mx-auto mt-3" />
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {videos.map((video, index) => (
              <div key={index} className="group relative cursor-pointer" onClick={() => openVideo(index)}>
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black/5 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:shadow-2xl">
                  {/* Thumbnail */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/40">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-all duration-500">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-all duration-500 group-hover:bg-white">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-heading ml-1" fill="currentColor" />
                    </div>
                  </div>

                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Video Number Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-satoshi-bold text-heading opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Video {index + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-300"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute -top-12 right-0 md:-top-14 md:-right-14 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 flex items-center justify-center transition-all duration-300 group z-10"
              aria-label="Close video"
            >
              <X className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Video Iframe */}
            <iframe
              width="100%"
              height="100%"
              src={`${videos[selectedVideo].url}&autoplay=1`}
              title={videos[selectedVideo].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
