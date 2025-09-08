import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Filter } from "lucide-react";

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and Stripe integration. Features include user authentication, product management, shopping cart, and payment processing.",
      image: "/placeholder-project-1.jpg",
      tags: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      category: "Web",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features built with React and Socket.io.",
      image: "/placeholder-project-2.jpg",
      tags: ["React", "Socket.io", "PostgreSQL", "Tailwind"],
      category: "Web",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 3,
      title: "Weather Forecast API",
      description: "RESTful API service providing weather forecasts with caching, rate limiting, and comprehensive documentation. Built with Node.js and Express.",
      image: "/placeholder-project-3.jpg",
      tags: ["Node.js", "Express", "Redis", "Docker"],
      category: "Backend",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 4,
      title: "React Native Fitness App",
      description: "Cross-platform mobile application for fitness tracking with workout plans, progress monitoring, and social features.",
      image: "/placeholder-project-4.jpg",
      tags: ["React Native", "Firebase", "Redux"],
      category: "Mobile",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 5,
      title: "AI Chat Bot",
      description: "Intelligent chatbot with natural language processing capabilities, integrated with multiple platforms and custom training data.",
      image: "/placeholder-project-5.jpg",
      tags: ["Python", "TensorFlow", "Flask", "NLP"],
      category: "Backend",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Modern, responsive portfolio website with smooth animations, dark mode, and optimized performance. Built with Next.js and Framer Motion.",
      image: "/placeholder-project-6.jpg",
      tags: ["Next.js", "Framer Motion", "TypeScript"],
      category: "Web",
      demoUrl: "#",
      githubUrl: "#",
    }
  ];

  const categories = ["All", "Web", "Mobile", "Backend"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section ref={ref} className="min-h-screen py-20 flex items-center">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={cardVariants} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Here are some of the projects I've worked on recently. Each one represents a unique challenge and solution.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div variants={cardVariants} className="flex justify-center mb-12">
            <div className="flex flex-wrap gap-2 p-2 glass-card">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeFilter === category ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveFilter(category)}
                  className={`transition-all duration-300 ${
                    activeFilter === category 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-primary/10"
                  }`}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                whileHover={{ y: -10 }}
                className="project-card group"
              >
                <Card className="overflow-hidden h-full bg-transparent border-none">
                  <CardContent className="p-0">
                    {/* Project Image */}
                    <div className="relative overflow-hidden">
                      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <div className="text-4xl font-bold text-muted-foreground/20">
                          {project.title.split(' ').map(word => word[0]).join('')}
                        </div>
                      </div>
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                        <Button size="sm" variant="secondary" asChild>
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Demo
                          </a>
                        </Button>
                        <Button size="sm" variant="secondary" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-1" />
                            Code
                          </a>
                        </Button>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* View More Button */}
          <motion.div variants={cardVariants} className="text-center mt-12">
            <Button variant="outline" size="lg" className="btn-glow">
              <Github className="w-5 h-5 mr-2" />
              View More on GitHub
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;