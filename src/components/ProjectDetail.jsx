import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { getSubfolders, getImagesInFolder, getImageUrl } from '../services/driveService';

const ROOT_ASSETS_FOLDER_ID = '1nNewuNkxRkNLlZ8AAy1uS-LSeY4rQy1k';

export default function ProjectDetail() {
    const { projectName } = useParams();
    const [projectImages, setProjectImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Ensure we scroll to top when opening a new project
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [projectName]);

    useEffect(() => {
        async function fetchProjectImages() {
            setLoading(true);
            setError(null);
            try {
                const decodedName = decodeURIComponent(projectName || '');

                // 1. Get all folders in root
                const rootFolders = await getSubfolders(ROOT_ASSETS_FOLDER_ID);
                const clientsFolder = rootFolders.find(f => f.name.toLowerCase() === 'clients');

                if (!clientsFolder) throw new Error("Could not find 'Clients' folder in Google Drive.");

                // 2. Get all project folders
                const projectFolders = await getSubfolders(clientsFolder.id);

                // 3. Find the specific project folder that matches the URL parameter
                const targetFolder = projectFolders.find(f => f.name === decodedName);

                if (!targetFolder) {
                    setProjectImages([]); // Empty
                    setLoading(false);
                    return;
                }

                // 4. Get images in that specific folder
                const images = await getImagesInFolder(targetFolder.id);
                setProjectImages(images.map(img => getImageUrl(img, 1200)));

            } catch (err) {
                console.error(err);
                setError("Failed to load project details. Check your API key and connection.");
            } finally {
                setLoading(false);
            }
        }

        if (projectName) {
            fetchProjectImages();
        }
    }, [projectName]);

    return (
        <section className="py-24 bg-stone-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="mb-12">
                    <Link to="/portfolio" className="inline-flex items-center gap-2 text-[var(--color-forest)] hover:text-[var(--color-sage)] font-medium transition-colors mb-6">
                        <ArrowLeft className="w-4 h-4" /> Back to Portfolio
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-[var(--color-forest)] font-semibold tracking-wider uppercase text-sm mb-3">Project Details</h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-stone-900 font-serif mb-6 capitalize">
                            {decodeURIComponent(projectName).replace(/-/g, ' ')}
                        </h3>
                    </motion.div>
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <Loader2 className="w-12 h-12 text-[var(--color-forest)] animate-spin" />
                        <p className="text-stone-500 font-medium tracking-wide">Loading project photos...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="py-32 text-center text-red-500 border border-red-200 bg-red-50 rounded-xl p-8 max-w-2xl mx-auto">
                        <p className="font-semibold text-lg">{error}</p>
                    </div>
                )}

                {!loading && !error && projectImages.length === 0 ? (
                    <div className="py-32 text-center text-stone-500">No images found for this project in Google Drive.</div>
                ) : (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                    >
                        <AnimatePresence mode='popLayout'>
                            {projectImages.map((imgUrl, index) => (
                                <motion.div
                                    key={imgUrl}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="aspect-square overflow-hidden rounded-2xl shadow-md group relative bg-stone-200"
                                >
                                    <img
                                        src={imgUrl}
                                        alt={`Project view ${index + 1}`}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                        loading="lazy"
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
