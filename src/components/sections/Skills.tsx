import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const skillCategories = [
    {
      title: "Frontend",
      color: "neon-purple",
      skills: [
        { name: "React", level: 95, icon: "⚛️" },
        { name: "TypeScript", level: 90, icon: "🔷" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "Vue.js", level: 75, icon: "💚" },
        { name: "Angular", level: 70, icon: "🅰️" },
        { name: "Tailwind CSS", level: 90, icon: "🎨" },
      ]
    },
    {
      title: "Backend", 
      color: "neon-cyan",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express", level: 85, icon: "🚂" },
        { name: "NestJS", level: 80, icon: "🐱" },
        { name: "Python", level: 75, icon: "🐍" },
        { name: "C#", level: 70, icon: "🔷" },
        { name: "GraphQL", level: 80, icon: "🔗" },
      ]
    },
    {
      title: "Database & Tools",
      color: "neon-green", 
      skills: [
        { name: "PostgreSQL", level: 85, icon: "🐘" },
        { name: "MongoDB", level: 80, icon: "🍃" },
        { name: "Redis", level: 75, icon: "🔴" },
        { name: "Docker", level: 80, icon: "🐳" },
        { name: "AWS", level: 75, icon: "☁️" },
        { name: "Git", level: 90, icon: "📂" },
      ]
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6 }
    }
  };

  const progressVariants = {
    hidden: { width: "0%" },
    visible: { width: "100%", transition: { duration: 1.5, delay: 0.5 } }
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
          <motion.div variants={cardVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Skills & Technologies
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Here are the technologies I've mastered and the tools I use to bring ideas to life.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div key={category.title} variants={cardVariants}>
                <Card className="p-6 glass-card h-full hover:bg-primary/5 transition-all duration-300">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-semibold mb-2">{category.title}</h3>
                    <div className={`w-16 h-1 bg-${category.color} mx-auto rounded-full`} />
                  </div>

                  <div className="space-y-6">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: 0.1 * skillIndex + 0.3 * categoryIndex }}
                        className="skill-icon"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{skill.icon}</span>
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {skill.level}%
                          </Badge>
                        </div>
                        
                        <div className="relative">
                          <div className="w-full bg-secondary rounded-full h-2">
                          <motion.div
                            className={`bg-gradient-to-r from-${category.color} to-${category.color}/80 h-2 rounded-full relative overflow-hidden`}
                            initial={{ width: "0%" }}
                            animate={inView ? { width: `${skill.level}%` } : { width: "0%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                          >
                              <div className="absolute inset-0 bg-white/20 animate-pulse" />
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div variants={cardVariants} className="mt-12 text-center">
            <h3 className="text-2xl font-semibold mb-6">Other Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Agile/Scrum", "CI/CD", "Testing (Jest, Cypress)", "Microservices", 
                "RESTful APIs", "WebRTC", "Socket.io", "Webpack", "Vite", "Figma",
                "Adobe XD", "Responsive Design", "SEO Optimization", "Performance Optimization"
              ].map((skill) => (
                <Badge 
                  key={skill} 
                  variant="outline" 
                  className="text-sm px-3 py-1 hover:bg-primary/10 transition-colors cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;