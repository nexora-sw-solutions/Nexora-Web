"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image, { StaticImageData } from 'next/image';

interface ProductCarouselProps {
    images: (string | StaticImageData)[];
    autoPlayInterval?: number;
}

const wrap = (min: number, max: number, v: number) => {
    const rangeSize = max - min;
    return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const ProductCarousel: React.FC<ProductCarouselProps> = ({ images, autoPlayInterval = 5000 }) => {
    const [[page, direction], setPage] = useState([0, 0]);
    const [resetTimer, setResetTimer] = useState(0);

    // We only have 3 images, but we wrap the index so it loops infinitely
    const imageIndex = wrap(0, images.length, page);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.95
        })
    };

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };

    const paginate = useCallback((newDirection: number) => {
        setPage([page + newDirection, newDirection]);
        setResetTimer(prev => prev + 1);
    }, [page]);

    useEffect(() => {
        const timer = setInterval(() => {
            paginate(1);
        }, autoPlayInterval);

        return () => clearInterval(timer);
    }, [paginate, autoPlayInterval, resetTimer]);

    if (!images || images.length === 0) return null;

    return (
        <div className="relative w-full max-w-6xl mx-auto aspect-[3/2] overflow-hidden rounded-[40px] shadow-2xl group border border-white/5">
            <AnimatePresence initial={false} custom={direction}>
                <motion.div
                    key={page}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.4 },
                        scale: { duration: 0.4 }
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={1}
                    onDragEnd={(e, { offset, velocity }) => {
                        const swipe = swipePower(offset.x, velocity.x);

                        if (swipe < -swipeConfidenceThreshold) {
                            paginate(1);
                        } else if (swipe > swipeConfidenceThreshold) {
                            paginate(-1);
                        }
                    }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={images[imageIndex]}
                        alt={`Product Slide ${imageIndex + 1}`}
                        fill
                        className="object-cover"
                        priority
                    />

                    {/* Overlay for better text visibility if needed */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="absolute inset-0 flex items-center justify-between p-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <button
                    onClick={() => paginate(-1)}
                    className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors pointer-events-auto"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={() => paginate(1)}
                    className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors pointer-events-auto"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            const newDirection = index > imageIndex ? 1 : -1;
                            setPage([page + (index - imageIndex), newDirection]);
                            setResetTimer(prev => prev + 1);
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === imageIndex ? 'w-8 bg-white' : 'bg-white/40 hover:bg-white/60'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductCarousel;
