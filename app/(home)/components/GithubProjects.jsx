"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaStar, FaCodeBranch, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { HiExternalLink } from 'react-icons/hi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { config } from '@/config';
import useSWR from 'swr';
import { formatDistanceToNow } from 'date-fns';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const containerAnimation = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const languageColors = {
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Java: '#b07219',
    'C#': '#178600',
    PHP: '#4F5D95',
    Ruby: '#701516',
    Go: '#00ADD8',
    Swift: '#ffac45',
    Kotlin: '#F18E33',
    Rust: '#dea584',
};

const ITEMS_PER_PAGE = 6;
const GITHUB_API_URL = `https://api.github.com/users/${config.social.github}/repos?sort=updated&direction=desc`;

const getProjectSize = (index) => {
    const sizes = [
        "col-span-2 sm:col-span-1 md:col-span-2 row-span-1", // First project - wide
        "col-span-1 sm:row-span-2 row-span-1", // Second project - tall
        "col-span-1 row-span-1", // Third project - normal
        "col-span-1 row-span-1", // Fourth project - normal
        "col-span-1 row-span-1", // Fifth project - normal
        "col-span-1 row-span-1", // Sixth project - normal
    ];
    return sizes[index % sizes.length];
};

const fetcher = async (url) => {
    const res = await fetch(url, {
        headers: {
            'Accept': 'application/vnd.github.v3+json',
            // Note: For public repositories, you don't need an access token
            // For private repositories, you'll need to add an access token
            // 'Authorization': `token ${process.env.NEXT_PUBLIC_GITHUB_TOKEN}`
        },
        next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const error = new Error('Failed to fetch GitHub projects');
        error.info = errorData.message || 'Unknown error occurred';
        error.status = res.status;
        
        // Handle rate limiting
        if (res.status === 403 && errorData.message?.includes('API rate limit exceeded')) {
            error.info = 'GitHub API rate limit exceeded. Please try again later.';
        }
        
        throw error;
    }

    const data = await res.json();
    
    // Filter out forked repositories and sort by stars
    return data
        .filter(repo => !repo.fork && !repo.archived)
        .sort((a, b) => b.stargazers_count - a.stargazers_count);
};

const ProjectSkeleton = () => (
    <div className="rounded-xl sm:rounded-2xl bg-black border-white/30 border p-3 sm:p-4 md:p-5 min-h-[120px] sm:min-h-[140px] h-full w-full">
        <div className="flex flex-col gap-2 sm:gap-3 h-full justify-between">
            <div className="space-y-2 sm:space-y-3">
                <div className="flex items-start justify-between gap-2">
                    <Skeleton className="h-3 sm:h-4 w-24 sm:w-32 bg-white/10" />
                    <Skeleton className="h-3 w-3 rounded-full bg-white/10" />
                </div>
                <Skeleton className="h-8 sm:h-12 w-full bg-white/10" />
            </div>
            <div className="flex items-center space-x-1.5 sm:space-x-2">
                <Skeleton className="h-2 sm:h-2.5 w-10 sm:w-12 bg-white/10" />
                <Skeleton className="h-2 sm:h-2.5 w-8 sm:w-10 bg-white/10" />
                <Skeleton className="h-2 sm:h-2.5 w-8 sm:w-10 bg-white/10" />
            </div>
        </div>
    </div>
);

const ErrorAlert = ({ error, onRetry }) => (
    <Alert variant="destructive" className="col-span-full">
        <FaExclamationCircle className="w-4 h-4" />
        <AlertDescription className="flex items-center justify-between">
            <span>
                Failed to load projects. Please try again later.
                Rate limit exceeded
            </span>
            <Button
                variant="outline"
                size="sm"
                onClick={onRetry}
                className="ml-4"
            >
                Try Again
            </Button>
        </AlertDescription>
    </Alert>
);

const ProjectCard = ({ project, size }) => {
    const topics = project.topics || [];

    return (
        <motion.a
            href={project.html_url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemAnimation}
            className={`relative group ${size}`}
        >
            <div
                className="
                    bg-black
                    border-white/30
                    border 
                    p-3 sm:p-4 md:p-5
                    rounded-xl sm:rounded-2xl
                    backdrop-blur-md 
                    cursor-pointer
                    relative overflow-hidden
                    h-full
                    w-full
                    min-h-[120px] sm:min-h-[140px]
                    flex flex-col
                    shadow-[0_4px_6px_rgba(0,0,0,0.5),0_0_10px_rgba(255,255,255,0.05)]
                    transition-all duration-300
                    group-hover:border-white/60
                    group-hover:shadow-[0_4px_6px_rgba(0,0,0,0.5),0_0_20px_rgba(255,255,255,0.1)]
                "
            >
                {/* Shiny overlay effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shiny-sweep" />
                </div>
                
                {/* Glossy shine effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
                    <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent rounded-t-2xl" />
                </div>

                <div className="relative flex flex-col gap-2 sm:gap-3 w-full z-10 h-full justify-between">
                    <div className="flex flex-col gap-2 sm:gap-3">
                        <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center space-x-1.5 sm:space-x-2 flex-1 min-w-0">
                                <FaGithub className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white flex-shrink-0" />
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <h3 className="font-bold text-white text-[10px] sm:text-xs md:text-sm truncate">
                                                {project.name}
                                            </h3>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>{project.name}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>
                            <HiExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white/60 group-hover:text-white transition-colors flex-shrink-0" />
                        </div>

                        <p className="text-[10px] sm:text-xs text-white/70 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                            {project.description || "No description provided"}
                        </p>
                    </div>

                    <div className="flex flex-col gap-1.5 sm:gap-2 mt-auto">
                        {topics.length > 0 && (
                            <div className="flex flex-wrap gap-1 sm:gap-1.5">
                                {topics.slice(0, size.includes('row-span-2') ? 3 : 2).map((topic) => (
                                    <span
                                        key={topic}
                                        className="text-[9px] sm:text-[10px] md:text-xs bg-white/10 text-white px-1 sm:px-1.5 md:px-2 py-0.5 rounded-full border border-white/20"
                                    >
                                        {topic}
                                    </span>
                                ))}
                                {topics.length > (size.includes('row-span-2') ? 3 : 2) && (
                                    <span className="text-[9px] sm:text-[10px] text-white/50">
                                        +{topics.length - (size.includes('row-span-2') ? 3 : 2)}
                                    </span>
                                )}
                            </div>
                        )}

                        <div className="flex items-center space-x-1.5 sm:space-x-2 md:space-x-3 flex-wrap">
                            {project.language && (
                                <div className="flex items-center space-x-0.5 sm:space-x-1">
                                    <div
                                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 rounded-full"
                                        style={{
                                            backgroundColor: languageColors[project.language] || '#ccc'
                                        }}
                                    />
                                    <span className="text-[9px] sm:text-[10px] md:text-xs text-white/70">
                                        {project.language}
                                    </span>
                                </div>
                            )}
                            <div className="flex items-center space-x-0.5 sm:space-x-1">
                                <FaStar className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 text-white/70" />
                                <span className="text-[9px] sm:text-[10px] md:text-xs text-white/70">
                                    {project.stargazers_count}
                                </span>
                            </div>
                            <div className="flex items-center space-x-0.5 sm:space-x-1">
                                <FaCodeBranch className="w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 text-white/70" />
                                <span className="text-[9px] sm:text-[10px] md:text-xs text-white/70">
                                    {project.forks_count}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.a>
    );
};

const GithubProjects = () => {
    const [page, setPage] = React.useState(1);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);

    const { data, error, isLoading, mutate } = useSWR(
        GITHUB_API_URL,
        fetcher,
        {
            revalidateOnFocus: false,
            revalidateOnReconnect: true,
            shouldRetryOnError: true,
            errorRetryCount: 3,
            errorRetryInterval: 5000,
        }
    );

    const handleRetry = () => {
        mutate();
    };

    const projects = React.useMemo(() => {
        if (!data) return [];
        return data.filter(project => 
            !project.fork && 
            !project.private
        );
    }, [data]);

    const displayProjects = React.useMemo(() => 
        isLoading || error ? [] : (projects || [])
    , [isLoading, error, projects]);
    
    const showSampleData = displayProjects.length === 0 && !isLoading;

    return (
        <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <motion.h2 
                            className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            Open Source Projects
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-base sm:text-lg text-muted-foreground px-4"
                        >
                            Check out my public portfolio projects on GitHub
                        </motion.p>
                    </div>

                    {error ? (
                        <div className="w-full py-12">
                            <ErrorAlert error={error} onRetry={handleRetry} />
                        </div>
                    ) : (
                        <>
                            <motion.div
                                variants={containerAnimation}
                                initial="hidden"
                                animate="show"
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-8"
                            >
                                {isLoading ? (
                                    Array.from({ length: 6 }).map((_, i) => (
                                        <ProjectSkeleton key={i} />
                                    ))
                                ) : showSampleData ? (
                                    <div className="col-span-full text-center py-10">
                                        <p className="text-white/70">No projects found on GitHub.</p>
                                        <p className="text-white/50 text-sm mt-2">
                                            Make sure you have public repositories in your GitHub account.
                                        </p>
                                    </div>
                                ) : (
                                    displayProjects.slice(0, ITEMS_PER_PAGE * page).map((project, index) => (
                                        <ProjectCard
                                            key={project.id}
                                            project={project}
                                            size={getProjectSize(index)}
                                        />
                                    ))
                                )}
                            </motion.div>

                            {!isLoading && displayProjects.length > ITEMS_PER_PAGE * page && (
                                <div className="flex justify-center mt-8">
                                    <Button
                                        onClick={() => setPage(p => p + 1)}
                                        variant="outline"
                                        className="px-6 py-2 text-sm font-medium"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'Loading...' : 'Load More'}
                                    </Button>
                                </div>
                            )}

                            <div className="mt-6 text-center text-sm text-muted-foreground">
                                {isLoading ? (
                                    <div className="flex items-center justify-center space-x-2">
                                        <FaSpinner className="animate-spin" />
                                        <span>Fetching projects from GitHub...</span>
                                    </div>
                                ) : (
                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                                        <span>
                                            Showing {Math.min(displayProjects.length, ITEMS_PER_PAGE * page)} of {displayProjects.length} projects
                                        </span>
                                        <span className="hidden sm:block">•</span>
                                        <a
                                            href={`https://github.com/${config.social.github}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-primary hover:underline flex items-center gap-1"
                                        >
                                            View all on GitHub <HiExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};
export default GithubProjects;