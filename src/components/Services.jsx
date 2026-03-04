import { motion } from 'framer-motion';
import { Leaf, Shovel, Trees, Scissors, Droplets, Sun, Truck } from 'lucide-react';

const services = [
    {
        icon: <Trees className="w-8 h-8" />,
        title: 'Landscape Design',
        description: 'Custom-tailored outdoor spaces that blend aesthetic beauty with environmental harmony.',
    },
    {
        icon: <Leaf className="w-8 h-8" />,
        title: 'Lawn Maintenance',
        description: 'Comprehensive care including mowing, aeration, and fertilization to keep your grass lush.',
    },
    {
        icon: <Scissors className="w-8 h-8" />,
        title: 'Tree & Shrub Care',
        description: 'Professional pruning and health assessments to ensure your plants thrive all year round.',
    },
    {
        icon: <Droplets className="w-8 h-8" />,
        title: 'Irrigation Systems',
        description: 'Smart watering solutions that conserve water while keeping your garden perfectly hydrated.',
    },
    {
        icon: <Sun className="w-8 h-8" />,
        title: 'Seasonal Cleanups',
        description: 'Preparing your landscape for changing seasons with thorough debris removal and planting.',
    },
    {
        icon: <Truck className="w-8 h-8" />,
        title: 'Plants Supply',
        description: 'We deliver a wide variety of healthy, beautiful plants directly to your location, anywhere you need them.',
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-[var(--color-forest)] font-semibold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-stone-900 mb-6 font-serif">
                            Professional Landscaping Services
                        </h3>
                        <p className="text-lg text-stone-600">
                            With decades of experience, we bring passion and precision to every project. Whether it's a complete redesign or regular upkeep, your outdoor space is in expert hands.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group bg-stone-50 border border-stone-100 rounded-2xl p-8 hover:bg-[var(--color-forest)] hover:text-white transition-colors duration-500 shadow-sm hover:shadow-2xl cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-xl bg-[var(--color-sage)]/20 text-[var(--color-forest)] group-hover:bg-white/20 group-hover:text-[var(--color-accent)] flex items-center justify-center mb-6 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3">
                                {service.icon}
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-stone-900 group-hover:text-white transition-colors">
                                {service.title}
                            </h4>
                            <p className="text-stone-600 group-hover:text-stone-200 transition-colors leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
