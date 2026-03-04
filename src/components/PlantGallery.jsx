import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSubfolders, getImagesInFolder, getImageUrl } from '../services/driveService';
import { Loader2 } from 'lucide-react';

const ROOT_ASSETS_FOLDER_ID = '1nNewuNkxRkNLlZ8AAy1uS-LSeY4rQy1k';

export default function PlantGallery() {
    const [categories, setCategories] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('');
    const [categoryNames, setCategoryNames] = useState([]);

    useEffect(() => {
        async function fetchGallery() {
            try {
                // 1. Get all folders in the root assets folder
                const rootFolders = await getSubfolders(ROOT_ASSETS_FOLDER_ID);
                const typesFolder = rootFolders.find(f => f.name.toLowerCase() === 'types');

                if (!typesFolder) {
                    throw new Error("Could not find 'Types' folder in Google Drive.");
                }

                // 2. Get all type folders inside 'Types'
                const typeFolders = await getSubfolders(typesFolder.id);

                const catMap = {};
                // 3. For each plant type, fetch its images
                await Promise.all(typeFolders.map(async (type) => {
                    const images = await getImagesInFolder(type.id);
                    if (images.length > 0) {
                        catMap[type.name] = images.map(img => getImageUrl(img, 800));
                    }
                }));

                const sortedNames = Object.keys(catMap).sort();

                setCategories(catMap);
                setCategoryNames(sortedNames);

                if (sortedNames.length > 0) {
                    setActiveTab(sortedNames[0]);
                }
            } catch (err) {
                console.error(err);
                setError("Failed to load gallery images. Check your API key and connection.");
            } finally {
                setLoading(false);
            }
        }

        fetchGallery();
    }, []);

    return (
        <section className="py-24 bg-[var(--color-stone)] min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h2 className="text-[var(--color-forest)] font-semibold tracking-wider uppercase text-sm mb-3">Our Work</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-6 font-serif text-stone-900">
                            Plant Gallery
                        </h3>
                        <p className="text-lg text-stone-600">
                            Browse through our extensive collection of indoor plants, roof gardens, and flowering shrubs.
                        </p>
                    </motion.div>
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <Loader2 className="w-12 h-12 text-[var(--color-forest)] animate-spin" />
                        <p className="text-stone-500 font-medium tracking-wide">Fetching plant gallery images...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="py-32 text-center text-red-500 border border-red-200 bg-red-50 rounded-xl p-8 max-w-2xl mx-auto">
                        <p className="font-semibold text-lg">{error}</p>
                        <p className="mt-2 text-sm text-red-400">Please make sure VITE_GOOGLE_DRIVE_API_KEY is configured correctly in your .env file.</p>
                    </div>
                )}

                {!loading && !error && categoryNames.length === 0 && (
                    <div className="py-32 text-center text-stone-500">No images found in the Google Drive gallery.</div>
                )}

                {!loading && !error && categoryNames.length > 0 && (
                    <>
                        {/* Category Tabs */}
                        <div className="flex flex-wrap justify-center gap-4 mb-12">
                            {categoryNames.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveTab(cat)}
                                    className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${activeTab === cat ? 'bg-[var(--color-forest)] text-white shadow-md border-transparent' : 'bg-white text-stone-600 hover:bg-stone-100 hover:text-[var(--color-forest)] border border-stone-200'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Image Grid */}
                        <motion.div
                            layout
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                        >
                            <AnimatePresence mode='popLayout'>
                                {categories[activeTab]?.map((imgUrl, index) => (
                                    <motion.div
                                        key={imgUrl} // Using exact URL to help react track uniqueness
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3 }}
                                        className="aspect-[4/5] overflow-hidden rounded-xl shadow-md group relative bg-stone-200"
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={`${activeTab} view ${index + 1}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                            loading="lazy"
                                        />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </>
                )}
            </div>
        </section>
    );
}
