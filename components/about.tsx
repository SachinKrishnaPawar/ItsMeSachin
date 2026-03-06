"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, Award, Palette } from "lucide-react"

const highlights = [
  { icon: GraduationCap, text: "Pre-final Year ECE" },
  { icon: Briefcase, text: "2 Internships" },
  { icon: Award, text: "IEEE RAS Chair" },
  { icon: Palette, text: "Creative Designer" },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">About Me</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        {/* Highlight badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20"
            >
              <item.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="bg-card/80 backdrop-blur-sm border-primary/10 shadow-lg">
            <CardContent className="p-8 md:p-10 space-y-6">
              <p className="text-lg leading-relaxed">
                <span className="font-semibold text-primary text-xl">I'm Sachin Krishna Pawar</span>, a Pre-final Year Electronics And Communication Engineering Undergraduate Student at Basaveshwar Engineering College, Bagalkot, with a strong passion for embedded systems, IoT, and emerging technologies.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                With hands-on experience in microcontrollers, sensor interfacing, and real-time system development, I've built impactful projects including an IoT-based Anti-Sleep Alarm, Accident Detection System, and ParaCare Smart Health Monitoring solution.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Currently serving as the <span className="font-medium text-foreground">RAS Chair at BEC-IEEE Student Branch (STB35261)</span>, I actively organize technical events and foster knowledge-sharing initiatives with my team. I've completed internships in <span className="font-medium text-foreground">Embedded Systems at InternPe</span> and <span className="font-medium text-foreground">Emerging Technologies (AI & Cloud) at Edunet Foundation</span> through AICTE & IBM SkillsBuild.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Beyond engineering, I bring creativity through singing, drawing, and design, blending artistic vision with technical precision. I'm actively seeking industry-oriented opportunities to contribute and grow as a professional engineer.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
