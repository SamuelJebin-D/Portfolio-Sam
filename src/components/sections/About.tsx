import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Coffee, Lightbulb, Users } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well-documented code"
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Finding creative solutions to complex technical challenges"
    },
    {
      icon: Users,
      title: "Team Player", 
      description: "Collaborating effectively with cross-functional teams"
    },
    {
      icon: Coffee,
      title: "Continuous Learner",
      description: "Always staying updated with the latest technologies"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section ref={ref} className="min-h-screen py-20 flex items-center">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                Passionate Full Stack Developer
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over 5 years of experience in web development, I specialize in creating 
                modern, responsive applications using cutting-edge technologies. My journey 
                started with a curiosity for how things work on the web, and it has evolved 
                into a passion for crafting exceptional digital experiences.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in the power of clean code, user-centered design, and continuous 
                learning. When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the developer community.
              </p>

              {/* Tech Stack */}
              <div className="pt-4">
                <h4 className="text-xl font-semibold mb-4">Technologies I love working with:</h4>
                <div className="flex flex-wrap gap-2">
                  {["React", "TypeScript", "Node.js", "Next.js", "PostgreSQL", "MongoDB", "AWS", "Docker"].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="p-6 glass-card hover:bg-primary/5 transition-all duration-300"
                >
                  <div className="mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          >
            {[
              { number: "50+", label: "Projects Completed" },
              { number: "5+", label: "Years Experience" },
              { number: "20+", label: "Happy Clients" },
              { number: "1000+", label: "Commits This Year" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;