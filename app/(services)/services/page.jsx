"use client"
import React from 'react';
import BackgroundEffects from '@/components/ui/background-effects';
import { config } from '@/config';
import SectionTitle from './components/SectionTitle';
import { ServicesList } from './components/ServicesList';

const ServicesPage = () => {
    return (
        <section className="py-16" id="services">
            <div className="container mx-auto px-6 md:px-64">
                <BackgroundEffects
                    variant="diagonal"
                    colors={{ first: "secondary", second: "secondary" }}
                    intensity="10"
                    blurAmount="3xl"
                />

                <div className="relative">
                    <SectionTitle />
                    <ServicesList services={config.services} />
                </div>
            </div>
        </section>
    );
};

export default ServicesPage;
