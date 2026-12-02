import React, { useState, useEffect } from 'react';
import './Hero.css';
import img1 from '../../assets/intro/img1.jpg';
import img2 from '../../assets/intro/img2.jpg';
import img3 from '../../assets/intro/img3.jpg';
import img4 from '../../assets/intro/img4.jpg';
import img5 from '../../assets/intro/img5.jpg';
import img6 from '../../assets/intro/img6.jpg';
import img7 from '../../assets/intro/img7.jpg';
import img8 from '../../assets/intro/img8.jpg';

const images = [img1, img2, img3, img4, img5, img6, img7, img8];

export default function RescueCard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ready, setReady] = useState(false);

  // Preload and decode every image before the slideshow starts
  useEffect(() => {
    let cancelled = false;

    Promise.all(
      images.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            if (img.decode) {
              img.decode().then(resolve).catch(resolve);
            } else {
              img.onload = img.onerror = resolve;
            }
          })
      )
    ).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Start rotating only once everything is loaded
  useEffect(() => {
    if (!ready) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [ready]);

  return (
    <div
  className="home-hero"
  style={{
    backgroundImage: `url(${images[currentIndex]})`,
    backgroundColor: '#1a1a1a',
  }}
>
  <div className="home-overlay" />
  <div className="container text-white">
        <div className="row justify-content-center">
          <div className="col-12">
            <h1 className="display-4 display-md-3 text-center title-animate mb-4">
              ResQHeart
            </h1>
          </div>
        </div>

        <div className="row justify-content-center mt-3 mt-md-4">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card resq-card shadow-lg">
              <div className="card-body p-3 p-md-4">
                <h5 className="card-title fs-5 fs-md-4">
                  Rescue. Heal. Love. 🐾
                </h5>
                <p className="card-text fs-6">
                  Every day, countless stray animals struggle to survive without food, shelter, or medical care.
                  <br /><br />
                  <strong>ResQHeart</strong> is a platform where compassion meets action. Join us in rescuing animals,
                  supporting their recovery, and finding them loving forever homes.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-2 gap-sm-3">
                  <a href="/donate" className="btn donate hover-zoom flex-sm-grow-1">
                    Donate Now
                  </a>
                  <a href="/volunteer" className="btn donate hover-zoom flex-sm-grow-1">
                    Become a Rescuer
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}