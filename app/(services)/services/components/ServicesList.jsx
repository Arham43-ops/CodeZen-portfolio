"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePencilAlt, HiOutlineCode, HiOutlineSparkles, HiOutlineDocumentText } from 'react-icons/hi';

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemAnimation = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.23, 1, 0.32, 1]
        }
    }
};

const getIcon = (iconName) => {
    const icons = {
        HiPaintBrush: <HiOutlinePencilAlt />,
        HiCode: <HiOutlineCode />,
        HiSparkles: <HiOutlineSparkles />,
        HiDocumentText: <HiOutlineDocumentText />
    }
    return icons[iconName] || <HiOutlinePencilAlt />
};

const ServiceCard = ({ service, index }) => {
    return (
        <motion.div
            variants={itemAnimation}
            className="group"
        >
            <div className="relative bg-black/40 backdrop-blur-sm rounded-2xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-500 overflow-hidden">
                {/* Shiny overlay effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shiny-sweep" />
                </div>

                {/* Glossy shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                </div>

                <div className="relative p-8 lg:p-10">
                    {/* Icon Section */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={`inline-flex p-4 rounded-2xl ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                        <div className={`w-8 h-8 ${service.iconColor}`}>
                            {getIcon(service.icon)}
                        </div>
                    </motion.div>

                    {/* Content */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-4 group-hover:text-white transition-colors duration-300">
                                {service.title}
                            </h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                {service.description}
                            </p>
                        </div>

                        {/* Features List */}
                        <div className="space-y-4">
                            <h4 className="text-lg font-semibold text-primary/80">What I Offer:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {service.features.map((feature, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-primary/60 flex-shrink-0" />
                                        <span className="text-white/80 text-sm">{feature}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Call to Action */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="pt-6 border-t border-zinc-800/50"
                        >
                            <p className="text-primary/70 text-sm mb-4">
                                Ready to bring your project to life? Let&apos;s discuss how I can help with {service.title.toLowerCase()}.
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 hover:border-primary/50 text-primary text-sm font-medium transition-all duration-300"
                                onClick={() => window.location.href = '/contact'}
                            >
                                <span>Get Started</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export const ServicesList = ({ services }) => {
    return (
        <motion.div
            variants={containerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-12"
        >
            {services.map((service, index) => (
                <ServiceCard key={index} service={service} index={index} />
            ))}
        </motion.div>
    );
};
