"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { HiOutlinePencilAlt, HiOutlineCode, HiOutlineSparkles, HiOutlineDocumentText, HiOutlineLightBulb } from 'react-icons/hi'
import { config } from '@/config'

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: [0.23, 1, 0.32, 1]
        }
    }
}

const getIcon = (iconName) => {
    const icons = {
        HiPaintBrush: <HiOutlinePencilAlt />,
        HiCode: <HiOutlineCode />,
        HiSparkles: <HiOutlineSparkles />,
        HiDocumentText: <HiOutlineDocumentText />
    }
    return icons[iconName] || <HiOutlineLightBulb />
}

const ServiceCard = ({ service, index }) => {
    return (
        <motion.div
            variants={itemAnimation}
            className="group relative"
        >
            <div className="relative h-full p-6 rounded-xl border border-zinc-800/50 hover:border-zinc-700/50 transition-all duration-300 bg-black/40 backdrop-blur-sm">
                {/* Shiny overlay effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent shiny-sweep" />
                </div>

                {/* Glossy shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300">
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-xl" />
                </div>

                <div className="relative z-10">
                    {/* Icon */}
                    <div className={`inline-flex p-3 rounded-xl ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`w-6 h-6 ${service.iconColor}`}>
                            {getIcon(service.icon)}
                        </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-white transition-colors duration-300">
                        {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-white/70">
                                <span className="text-primary/60 mt-0.5">•</span>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    )
}

const ServicesSection = () => {
    const services = config.services

    return (
        <section className="py-24" id="services">
            <div className="container mx-auto px-6">
                <motion.div
                    variants={containerAnimation}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-16"
                >
                    {/* Header */}
                    <div className="max-w-2xl mx-auto text-center space-y-6">
                        <motion.div
                            variants={itemAnimation}
                            className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm"
                        >
                            <HiOutlineLightBulb className="w-5 h-5 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                Services & Expertise
                            </span>
                        </motion.div>
                        
                        <motion.div variants={itemAnimation} className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary">
                                What I Offer
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                Comprehensive digital solutions to help your business thrive in the modern landscape
                            </p>
                        </motion.div>
                    </div>

                    {/* Services Grid */}
                    <motion.div
                        variants={containerAnimation}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        {services.map((service, index) => (
                            <ServiceCard key={index} service={service} index={index} />
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default ServicesSection
