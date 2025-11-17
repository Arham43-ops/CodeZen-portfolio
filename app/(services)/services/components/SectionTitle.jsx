"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineLightBulb } from 'react-icons/hi';

const SectionTitle = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-6 mb-16"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center space-x-2 bg-secondary/10 border-[1.8px] border-zinc-900/70 px-4 py-2 rounded-full text-primary backdrop-blur-sm"
            >
                <HiOutlineLightBulb className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-primary">
                    Services & Expertise
                </span>
            </motion.div>
            
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-primary">
                    My Services
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Comprehensive digital solutions to help your business thrive in the modern landscape. 
                    From concept to execution, I bring expertise across multiple domains to deliver exceptional results.
                </p>
            </motion.div>
        </motion.div>
    );
};

export default SectionTitle;
