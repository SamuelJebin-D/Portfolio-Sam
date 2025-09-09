import { motion } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import Typewriter from "typewriter-effect";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Home = () => {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Greeting */}
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl text-muted-foreground mb-4"
          >
            Hi there, I'm
          </motion.h2>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 glow-text"
          >
            Samuel Jebin
          </motion.h1>

          {/* Typewriter Effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-2xl md:text-4xl font-semibold mb-8"
          >
            <Typewriter
              options={{
                strings: [
                  "Full Stack Developer",
                  "AI Engineer",
                  "Cloud Enthusiast",
                  
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Passionate about creating beautiful, functional, and user-centered digital experiences.
            I turn ideas into reality with clean code and innovative solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Button 
              onClick={scrollToProjects}
              size="lg"
              className="btn-glow text-lg px-8 py-6 bg-primary hover:bg-primary/90"
            >
              View My Work
              <ChevronDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 border-primary/50 hover:bg-primary/10"
                >
                  View Resume
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-5xl w-[92vw] h-[85vh] p-0 overflow-hidden">
                <DialogHeader className="px-6 pt-6 pb-2">
                  <DialogTitle>Resume</DialogTitle>
                </DialogHeader>
                <div className="h-full">
                  <iframe 
                    src="/sam_resume.pdf"
                    title="Samuel Jebin Resume"
                    className="w-full h-[calc(85vh-64px)]"
                  />
                </div>
                <div className="px-6 pb-6">
                  <a
                    href="/sam_resume.pdf"
                    download
                    className="text-primary underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Resume
                  </a>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex justify-center space-x-6"
          >
            {[
              { icon: Github, href: "https://github.com/SamuelJebin-D", label: "GitHub", target: "_blank", rel: "noopener noreferrer", onClick: null },
              { icon: Linkedin, href: "https://www.linkedin.com/in/samuel-jebin-d-093a10257/", label: "LinkedIn", target: "_blank", rel: "noopener noreferrer", onClick: null },
              { icon: Code, href: "https://leetcode.com/u/samueljebin/", label: "LeetCode", target: "_blank", rel: "noopener noreferrer", onClick: null },
              { icon: Mail, href: "#", label: "Email", target: null, rel: null, onClick: scrollToContact },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.target}
                rel={social.rel}
                onClick={social.onClick ? (e) => { e.preventDefault(); social.onClick(); } : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 glass-card hover:bg-primary/10 transition-colors group"
              >
                <social.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-neon-purple/10 blur-xl"
        />
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-neon-cyan/10 blur-xl"
        />

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground animate-glow-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;