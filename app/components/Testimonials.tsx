'use client';

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <section className="section no-top-space">
      <div className="w-layout-blockcontainer base-container w-container">
        <div className="clients-wrapper">
          <h2 className="gradient-title" data-scroll-animate="fade-up">What our users say</h2>
          <div className="clients-images">
            <Image
              src="/assets/original/author-image.webp"
              alt="author image"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/young-man-laptop.webp"
              alt="young man worker using laptop"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-7.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-close-up-9.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-15.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/young-handsome-man-posing.webp"
              alt="young handsome man posing"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-8.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/woman-image.webp"
              alt="woman image"
              width={60}
              height={60}
              className="clients-image fit-cover-top"
            />
            <Image
              src="/assets/original/member-photo-1.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/review-image.webp"
              alt="review image"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/man-image.webp"
              alt="man image"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-3.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-6.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/woman-image-small.webp"
              alt="woman image small"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/image-176.webp"
              alt="man in white t-shirt, hands crossed"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/woman-image-medium.webp"
              alt="woman image medium"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-14.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/young-asian-woman-working-remotely.webp"
              alt="young asian woman working remotely"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
            <Image
              src="/assets/original/member-photo-2.webp"
              alt="photo"
              width={60}
              height={60}
              className="clients-image"
            />
          </div>
          <div className="reviews-slider-center w-slider" role="region" aria-label="carousel">
            <div className="w-slider-mask">
              <div 
                style={{ 
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  transform: `translateX(-${currentSlide * (100 / totalSlides)}%)`,
                  transition: 'transform 0.5s ease-in-out',
                  width: `${totalSlides * 100}%`
                }}
              >
                <div className="reviews-slide-center w-slide" role="group" style={{ width: `${100 / totalSlides}%`, display: 'inline-block', verticalAlign: 'top' }}>
                  <div className="reviews-slide-center-wrapper">
                    <p className="description-large margin-bottom-medium">
                      &quot;Having an IRA directly inside my wallet finally made my crypto feel organized. I don&apos;t have to move funds around or track anything manually. It&apos;s the first feature that made me want to stay with one platform.&quot;
                    </p>
                    <div className="author-info-wrapper">
                      <h4>Jordan Lee</h4>
                      <p>Long-term crypto investor</p>
                    </div>
                  </div>
                </div>
                <div className="reviews-slide-center w-slide" role="group" style={{ width: `${100 / totalSlides}%`, display: 'inline-block', verticalAlign: 'top' }}>
                  <div className="reviews-slide-center-wrapper">
                    <p className="description-large margin-bottom-medium">
                      &quot;I used to bounce between apps constantly, but the retirement account gave me a real reason to stay put. I contribute regularly now, and it feels like I&apos;m actually building something instead of just trading.&quot;
                    </p>
                    <div className="author-info-wrapper">
                      <h4>Maya Chen</h4>
                      <p>Web3 power user</p>
                    </div>
                  </div>
                </div>
                <div className="reviews-slide-center w-slide" role="group" style={{ width: `${100 / totalSlides}%`, display: 'inline-block', verticalAlign: 'top' }}>
                  <div className="reviews-slide-center-wrapper">
                    <p className="description-large margin-bottom-medium">
                      &quot;Opening the IRA was shockingly simple. Everything was handled inside the app, and I didn&apos;t have to think about forms or tax stuff. It&apos;s easily the smoothest financial experience I&apos;ve had in crypto.&quot;
                    </p>
                    <div className="author-info-wrapper">
                      <h4>Daniel Rivera</h4>
                      <p>Early adopter</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="reviews-slider-center-nav w-slider-nav w-slider-nav-invert">
              <div 
                className={`w-slider-dot ${currentSlide === 0 ? 'w-active' : ''}`} 
                role="button" 
                aria-label="Show slide 1 of 3"
                onClick={() => goToSlide(0)}
                style={{ cursor: 'pointer' }}
              ></div>
              <div 
                className={`w-slider-dot ${currentSlide === 1 ? 'w-active' : ''}`} 
                role="button" 
                aria-label="Show slide 2 of 3"
                onClick={() => goToSlide(1)}
                style={{ cursor: 'pointer' }}
              ></div>
              <div 
                className={`w-slider-dot ${currentSlide === 2 ? 'w-active' : ''}`} 
                role="button" 
                aria-label="Show slide 3 of 3"
                onClick={() => goToSlide(2)}
                style={{ cursor: 'pointer' }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

