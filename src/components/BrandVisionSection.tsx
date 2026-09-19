import React from 'react';
import { motion } from 'motion/react';
import { Plane, Trees, ShieldCheck, MapPin, Award } from 'lucide-react';

export const BrandVisionSection: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full bg-[#FF0000] flex flex-col z-10 overflow-hidden font-manrope">
      
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      {/* Floating Milestone Badges */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto pt-16 px-6 flex flex-wrap justify-center gap-3 md:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold shadow-lg"
        >
          <Plane className="w-4 h-4 text-white" />
          <span>Sikkim Airport Geodetic Survey</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold shadow-lg"
        >
          <Plane className="w-4 h-4 text-white" />
          <span>Guwahati Airport Runway & OLS Survey</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold shadow-lg"
        >
          <Trees className="w-4 h-4 text-white" />
          <span>Extensive Forest Mapping & LiDAR</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-semibold shadow-lg"
        >
          <ShieldCheck className="w-4 h-4 text-white" />
          <span>10+ Years Govt Contractor • Raniganj</span>
        </motion.div>
      </div>

      {/* 1. Centered Content */}
      <div className="flex-1 flex flex-col items-center w-full pt-[80px] md:pt-[160px]">
        <div className="flex flex-col items-center w-full px-8 text-center z-20 relative max-w-[900px] h-auto mx-auto">
          
          {/* a) Logo SVG -- white fill, 80x80, mb-12 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-xl"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M60 120C26.8629 120 0 93.1371 0 60V0C22.5654 0 42.2213 12.4569 52.4662 30.8691C38.4788 34.2089 28.0787 46.7902 28.0787 61.8006V63.1443C28.0787 79.9648 41.7146 93.6006 58.5353 93.6006H59.8789L59.8785 61.8006C59.8785 79.3633 74.1159 93.6006 91.6787 93.6006L91.6787 61.8006C91.6787 44.2783 77.5071 30.0661 60 30.0008L60 0H62.5352C94.2722 0 120 25.7279 120 57.4648V60C120 93.1371 93.1371 120 60 120Z"
                fill="white"
              />
            </svg>
          </motion.div>

          {/* b) Mission statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white text-[16px] w-full max-w-[460px] leading-[1.6] mb-[36px] uppercase tracking-wider mx-auto font-medium"
          >
            We Built Pramodya Group With A Single Purpose: To Eliminate Geospatial Uncertainty And Deliver Millimeter Precision To India's Critical Infrastructure.
          </motion.p>

          {/* c) Cursive signature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-marck text-white text-[100px] md:text-[130px] leading-none mb-[32px] select-none drop-shadow-md"
          >
            S.P.D
          </motion.div>

          {/* d) Two paragraphs (Title Case, font-light) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-white leading-[1.7] mb-[60px] md:mb-20 w-full flex flex-col items-center font-light text-slate-100"
          >
            <p className="mb-[20px] text-[15px] md:text-[16px] w-[460px] max-w-full text-center">
              From Complex Geodetic Mountain Surveys At Sikkim Airport And Runway Alignments At Guwahati Airport, To Dense Forest Canopy Mapping And West Bengal Cadastral Demarcation, We Deliver Uncompromising Quality.
            </p>
            <p className="text-[15px] md:text-[16px] w-[460px] max-w-full text-center">
              Your Projects Demand Rock-Solid Precision, Not Approximation. Let Our DGPS Fleet And Autonomous Aerial Drones Handle The Terrain, So You Build With Complete Confidence.
            </p>
          </motion.div>

        </div>
      </div>

      {/* 2. Bottom Video with Red Gradient Blend */}
      <div className="relative w-full shrink-0">
        <div className="absolute top-0 left-0 w-full h-[120px] bg-gradient-to-b from-[#FF0000] to-transparent z-10 pointer-events-none" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto block object-contain"
        >
          <source
            src="https://res.cloudinary.com/daklr2whx/video/upload/v1778602552/track-video_2_s9lp53.mp4"
            type="video/mp4"
          />
        </video>
      </div>

    </section>
  );
};
