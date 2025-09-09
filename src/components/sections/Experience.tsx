import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Briefcase, ChevronRight } from "lucide-react";

type Promotion = {
  title: string;
  fromYear: string;
  toYear: string;
};

type ExperienceItem = {
  company: string;
  role: string;
  durationYears: number;
  from: string;
  to: string;
  promotions?: Promotion[];
  summaryPoints: string[];
  tags: string[];
  link?: string;
};

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const experiences: ExperienceItem[] = [
    {
      company: "Kasadara Technology Solutions",
      role: "Software Engineer",
      durationYears: 1,
      from: "September 2024",
      to: "Present",
      promotions: [
        { title: "Software Engineer", fromYear: "April 2025", toYear: "Present" },
        { title: "Software Engineer Traniee", fromYear: "September 2024", toYear: "March 2025" },
      ],
      summaryPoints: [
        "Developed dynamic and user-friendly UI screens using Angular 16, enhancing user experience.",
        "Designed and implemented REST APIs for complex XML validations, reducing processing errors by 40%.",
        " Worked on Aristotle AI Engine, An AI web application that uses Multiple AI models like Vertex AI, Open AI, AWS Bedrocks "
      ],
      tags: ["ASP .NET", "Angular 17", "MySQL", "Azure AI Services", "AWS (EC2, S3, RDS, Lambda)"],
      link: "https://kasadara.com/",
    },
    {
      company: "Hexaware Technologies",
      role: "Graduate Engineer Trainee",
      durationYears: 0.6,
      from: "January 2024",
      to: "May 2024",
      promotions: [{ title: "Intern", fromYear: "January 2024", toYear: "May 2024" }],
      summaryPoints: [
       
        "Gained Expertise in MVC architecture and developed RESTful APIs, enhancing backend development skill by 60%.",
 "Developed robust CRUD-based application such as Hospital management system and Virtual art Gallery. Optimized repository management using Git, improving version control and collaboration efficiency by 50%.",
      ],
      tags: ["ASP .NET", "Angular 17", "MySQL"],
      link: "https://hexaware.com/",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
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
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Experience</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Companies I have worked with.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20" />

            <div className="space-y-10">
              {experiences.map((exp, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={exp.company + index}
                    variants={itemVariants}
                    className={`relative flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}
                  >
                    {/* Dot */}
                    <div
                      className="absolute left-2 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(139,92,246,0.6)]"
                      aria-hidden
                    />

                    <Card className={`w-full md:w-[48%] ml-10 md:ml-0 ${isLeft ? "md:mr-auto" : "md:ml-auto"}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Briefcase className="w-5 h-5 text-primary" />
                              <h3 className="text-xl font-semibold">{exp.company}</h3>
                            </div>
                            <div className="text-muted-foreground mb-2">
                              {exp.role} • {exp.from} – {exp.to} ({exp.durationYears} yrs)
                            </div>
                          </div>
                          {exp.link ? (
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-primary hover:underline"
                            >
                              Company
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          ) : null}
                        </div>

                        <ul className="text-muted-foreground mb-4 list-disc pl-6 space-y-1">
                          {exp.summaryPoints.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>

                        {exp.promotions && exp.promotions.length > 0 && (
                          <div className="mb-4">
                            <div className="font-medium mb-2">Promotions</div>
                            <div className="space-y-2">
                              {exp.promotions.map((p, i) => (
                                <div key={p.title + i} className="flex items-center text-sm text-muted-foreground">
                                  <ChevronRight className="w-4 h-4 mr-2 text-primary" />
                                  <span className="mr-2">{p.title}</span>
                                  <Badge variant="secondary">
                                    {p.fromYear} – {p.toYear}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((t) => (
                            <Badge key={t} variant="secondary" className="text-xs px-2 py-1">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;


