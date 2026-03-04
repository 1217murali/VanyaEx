import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Truck, Shield, Leaf, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import { getSubfolders, getImagesInFolder, getImageUrl } from '../services/driveService';

const ROOT_ASSETS_FOLDER_ID = '1nNewuNkxRkNLlZ8AAy1uS-LSeY4rQy1k';
// sample code
export default function Hero() {
  const [showcaseImages, setShowcaseImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchShowcaseImages() {
      try {
        const rootFolders = await getSubfolders(ROOT_ASSETS_FOLDER_ID);
        const photosFolder = rootFolders.find(f => f.name.toLowerCase() === 'photos');

        if (photosFolder) {
          const images = await getImagesInFolder(photosFolder.id);
          // Get up to 3 images for the showcase
          setShowcaseImages(images.slice(0, 3).map(img => getImageUrl(img, 800)));
        }
      } catch (err) {
        console.error("Failed to fetch Hero showcase images:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchShowcaseImages();
  }, []);

  return (
    <>
      <section id="home" className="relative pt-20 pb-24 md:pt-32 md:pb-40 lg:pb-48 bg-[#0d0e15]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0 bg-[#0d0e15] overflow-hidden">
          <Spline
            scene="https://prod.spline.design/Al7k3JX8WGQB5k-N/scene.splinecode"
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[var(--color-forest)]/20 text-[var(--color-accent)] font-semibold tracking-wider text-sm mb-6 backdrop-blur-sm border border-[var(--color-forest)]/30">
              PREMIUM LANDSCAPE DESIGN
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
              Transforming Spaces into <span className="text-[var(--color-accent)]">Living Masterpieces</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto drop-shadow-md">
              Expert landscape design and lawn maintenance tailored for your business and home.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/portfolio"
                className="w-full sm:w-auto overflow-hidden rounded-full shadow-[0_0_20px_rgba(45,74,34,0.4)]"
              >
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(45,74,34,0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full h-full flex items-center justify-center gap-2 bg-[var(--color-forest)] hover:bg-[var(--color-sage)] text-white px-8 py-4 font-semibold transition-all duration-300 group"
                >
                  View Our Work <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </Link>
              <Link
                to="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto overflow-hidden rounded-full border border-white/30"
              >
                <motion.div
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full h-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 font-semibold transition-all duration-300 group"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Contact Us
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Informational Feature Cards - Absolutely positioned overlapping the bottom of the 3D scene */}
        <div className="absolute -bottom-10 md:-bottom-12 left-0 right-0 w-full z-30 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
          >
            {/* Card 1 */}
            <div className="bg-stone-50/95 backdrop-blur-md rounded-xl p-5 md:p-6 flex items-center justify-center sm:justify-start gap-4 shadow-2xl shadow-black/30 border border-stone-200/50 hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[var(--color-sage)]/20 p-3 rounded-lg text-[var(--color-forest)] shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-stone-800 font-semibold text-lg text-left whitespace-nowrap">Pan-India Delivery</h3>
            </div>

            {/* Card 2 */}
            <div className="bg-stone-50/95 backdrop-blur-md rounded-xl p-5 md:p-6 flex items-center justify-center sm:justify-start gap-4 shadow-2xl shadow-black/30 border border-stone-200/50 hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[var(--color-sage)]/20 p-3 rounded-lg text-[var(--color-forest)] shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-stone-800 font-semibold text-lg text-left whitespace-nowrap">Premium Quality</h3>
            </div>

            {/* Card 3 */}
            <div className="bg-stone-50/95 backdrop-blur-md rounded-xl p-5 md:p-6 flex items-center justify-center sm:justify-start gap-4 shadow-2xl shadow-black/30 border border-stone-200/50 hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[var(--color-sage)]/20 p-3 rounded-lg text-[var(--color-forest)] shrink-0">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-stone-800 font-semibold text-lg text-left whitespace-nowrap">20+ Years Experience</h3>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Showcase Images Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-20 relative">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 text-[var(--color-forest)] animate-spin" />
          </div>
        ) : showcaseImages.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {showcaseImages.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-2xl shadow-xl group">
                <img
                  src={img}
                  alt={`Landscape Showcase ${i + 1}`}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>
            ))}
          </motion.div>
        ) : null}
      </section>
    </>
  );
}
