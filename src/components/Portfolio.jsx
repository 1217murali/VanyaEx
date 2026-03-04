import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getSubfolders, getImagesInFolder, getImageUrl } from '../services/driveService';
import { Loader2 } from 'lucide-react';

const ROOT_ASSETS_FOLDER_ID = '1nNewuNkxRkNLlZ8AAy1uS-LSeY4rQy1k';

export default function Portfolio() {
    const [categories, setCategories] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPortfolio() {
            try {
                // 1. Get all folders in the root assets folder
                const rootFolders = await getSubfolders(ROOT_ASSETS_FOLDER_ID);
                const clientsFolder = rootFolders.find(f => f.name.toLowerCase() === 'clients');

                if (!clientsFolder) {
                    throw new Error("Could not find 'Clients' folder in Google Drive.");
                }

                // 2. Get all project folders inside 'Clients'
                const projectFolders = await getSubfolders(clientsFolder.id);

                const catMap = {};
                // 3. For each project, fetch its images
                await Promise.all(projectFolders.map(async (project) => {
                    const images = await getImagesInFolder(project.id);
                    if (images.length > 0) {
                        catMap[project.name] = images.map(img => getImageUrl(img, 800));
                    }
                }));

                setCategories(catMap);
            } catch (err) {
                console.error(err);
                setError("Failed to load portfolio images. Check your API key and connection.");
            } finally {
                setLoading(false);
            }
        }

        fetchPortfolio();
    }, []);

    const categoryNames = Object.keys(categories).sort();

    return (
        <section id="portfolio" className="py-24 bg-stone-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col mb-12 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-[var(--color-forest)] font-semibold tracking-wider uppercase text-sm mb-3">Our Work</h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-stone-900 font-serif mb-6">
                            Featured Projects
                        </h3>
                        <p className="text-lg text-stone-600">
                            Explore our latest landscape designs, installations, and maintenance projects.
                        </p>
                    </motion.div>
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <Loader2 className="w-12 h-12 text-[var(--color-forest)] animate-spin" />
                        <p className="text-stone-500 font-medium tracking-wide">Fetching high-quality portfolio images...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="py-32 text-center text-red-500 border border-red-200 bg-red-50 rounded-xl p-8 max-w-2xl mx-auto">
                        <p className="font-semibold text-lg">{error}</p>
                        <p className="mt-2 text-sm text-red-400">Please make sure VITE_GOOGLE_DRIVE_API_KEY is configured correctly in your .env file.</p>
                    </div>
                )}

                {!loading && !error && categoryNames.length === 0 && (
                    <div className="py-32 text-center text-stone-500">No portfolio projects found in Drive.</div>
                )}

                {/* Image Grid */}
                {!loading && !error && categoryNames.length > 0 && (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence mode='popLayout'>
                            {categoryNames.map((cat, index) => {
                                // Get the first image of each category to use as the cover photo
                                const coverImage = categories[cat][0];
                                return (
                                    <motion.div
                                        key={cat}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="group relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 aspect-[4/3] bg-stone-200"
                                    >
                                        <Link to={`/portfolio/${encodeURIComponent(cat)}`} className="block w-full h-full">
                                            <img
                                                src={coverImage}
                                                alt={`${cat} cover`}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                                <span className="text-[var(--color-accent)] font-medium text-xs mb-1 uppercase tracking-wider">View Full Project</span>
                                                <h4 className="text-white text-xl font-bold">{cat}</h4>
                                            </div>
                                        </Link>
                                    </motion.div>
                                )
                            })}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
