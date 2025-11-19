"use client"
import { services } from '@/lib/services';
import { notFound, useParams } from 'next/navigation';
import { HiArrowLeft } from 'react-icons/hi';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getIcon } from '@/lib/icons';

const ServiceDetail = ({ service }) => {
    const IconComponent = getIcon(service.icon);


    return (
        <section className="py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Link href="/services">
                        <Button variant="outline" className="mb-8">
                            <HiArrowLeft className="mr-2" />
                            Back to Services
                        </Button>
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <div className={`p-3 rounded-xl ${service.color}`}>
                            <IconComponent className={`w-8 h-8 ${service.iconColor}`} />
                        </div>
                        <h1 className="text-4xl font-bold text-primary">{service.title}</h1>
                    </div>

                    <p className="text-lg text-muted-foreground mb-8">{service.description}</p>

                    <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: service.longDescription }} />

                    <div className="mt-12">
                        <h3 className="text-2xl font-semibold mb-4">Features</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {service.features.map((feature, index) => (
                                <li key={index} className="bg-secondary/10 p-4 rounded-lg">
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const ServicePage = () => {
    const params = useParams();
    const service = services.find(s => s.slug === params.slug);

    if (!service) {
        notFound();
    }

    return <ServiceDetail service={service} />;
};

export default ServicePage;
