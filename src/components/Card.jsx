import React from "react";
import { motion } from "framer-motion";

const Card = ({ project }) => {
    return (
        <motion.div 
            className="mx-auto card cursor-pointer hover:shadow-2xl transition-all duration-500 border border-border rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <a href={project.link} target="_blank" rel="noreferrer">
                <div className="relative overflow-hidden rounded-t-2xl">
                    <img 
                        className="rounded-t-2xl w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                        src={project.image} 
                        alt={project.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.9)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-foreground font-mono text-sm tracking-wider">VIEW PROJECT</span>
                    </div>
                </div>
            </a>
            <div className="p-6 bg-card-foreground backdrop-blur-sm rounded-b-2xl">
                <a href={project.link} target="_blank" rel="noreferrer">
                    <h5 className="mb-3 text-xl font-bold tracking-tight text-foreground font-heading hover:text-accent transition-colors duration-300">
                        {project.title}
                    </h5>
                </a>
                <p className="mb-4 font-normal text-muted-text line-clamp-3 text-sm">{project.description}</p>
                <div className="flex justify-between items-center">
                    <a
                        href={project.link}
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-on-primary bg-primary rounded-lg hover:bg-primary-dark focus:ring-4 focus:outline-none focus:ring-primary/30 transition-all duration-300"
                    >
                        View Project
                        <svg
                            className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 14 10"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M1 5h12m0 0L9 1m4 4L9 9"
                            />
                        </svg>
                    </a>
                    <div className="flex space-x-2">
                        <span className="w-2 h-2 rounded-full bg-primary"></span>
                        <span className="w-2 h-2 rounded-full bg-accent"></span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Card;