import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Jenkins',
        role: 'Homeowner',
        content: 'The team transformed our barren backyard into a beautiful, flourishing garden. Their attention to detail and knowledge of native plants is unmatched!',
        rating: 5,
    },
    {
        name: 'Michael Chen',
        role: 'Commercial Property Manager',
        content: 'Reliable, professional, and thoroughly expert at what they do. Our corporate campus has never looked better since we hired them for regular maintenance.',
        rating: 5,
    },
    {
        name: 'Emily Roberts',
        role: 'Homeowner',
        content: 'We loved the 3D design process. They listened to exactly what we wanted for our patio and hardscaping, and executed it flawlessly on time and on budget.',
        rating: 5,
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white text-stone-900 relative overflow-hidden">
            {/* Decorative Background Icon */}
            <Quote className="absolute -right-10 -bottom-10 w-96 h-96 text-[var(--color-sage)]/10 rotate-12" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-[var(--color-forest)] font-semibold tracking-wider uppercase text-sm mb-3">Testimonials</h2>
                        <h3 className="text-3xl md:text-5xl font-bold mb-6 font-serif text-stone-900">
                            What Our Clients Say
                        </h3>
                        <p className="text-lg text-stone-600">
                            Don't just take our word for it. Read how we've helped homeowners and businesses create stunning outdoor spaces.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10, scale: 1.02, backgroundColor: 'var(--color-forest)' }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group bg-white rounded-2xl p-8 border border-stone-200 shadow-xl relative transition-all duration-500 cursor-default"
                        >
                            <Quote className="absolute top-6 right-8 w-10 h-10 text-[var(--color-sage)]/20 group-hover:text-white/20 transition-colors duration-500" />

                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-[var(--color-accent)] text-[var(--color-accent)] drop-shadow-[0_0_8px_rgba(242,166,90,0.5)] group-hover:drop-shadow-[0_0_12px_rgba(242,166,90,0.8)] transition-all duration-300" />
                                ))}
                            </div>

                            <p className="text-stone-700 group-hover:text-stone-200 text-lg leading-relaxed mb-8 relative z-10 italic transition-colors duration-500">
                                "{testimonial.content}"
                            </p>

                            <div>
                                <h4 className="font-bold text-stone-900 group-hover:text-white text-lg transition-colors duration-500">{testimonial.name}</h4>
                                <p className="text-[var(--color-forest)] group-hover:text-[var(--color-sage)] text-sm transition-colors duration-500">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
