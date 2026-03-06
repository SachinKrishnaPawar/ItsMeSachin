"use client"

import { motion } from "framer-motion"
import { Crown, Award, Users, Handshake, Mic, FileText, Rocket, Trophy } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const experiences = [
  {
    title: "Chair, BEC-IEEE RAS",
    period: "2026",
    description:
      "Leading the IEEE Robotics & Automation Society at BEC, driving technical initiatives and fostering innovation in robotics and automation among students.",
    icon: Crown,
  },
  {
    title: "Secretary, BEC-IEEE VTS",
    period: "2025",
    description:
      "Coordinating society-level activities for the IEEE Vehicular Technology Society, organizing events and facilitating communication for knowledge sharing.",
    icon: Award,
  },
  {
    title: "IEEE Day Ambassador 2025",
    period: "2025",
    description:
      "Organized 16 events including a 12-day Quiz-A-Thon and Sub-Regional Science Centre visit. Achieved global recognition as one of the Top 5 Performing IEEE Day Ambassadors worldwide.",
    icon: Rocket,
  },
  {
    title: "Mentor & Co-Mentor, F.A.I.L",
    period: "2024 - 2025",
    description:
      "Served as Co-Mentor in F.A.I.L 2024 and Mentor in F.A.I.L 2025, guiding juniors and introducing them to essential technical tools like Discord, GitHub, and LinkedIn.",
    icon: Users,
  },
  {
    title: "SAC Volunteer, IEEE Bangalore Section",
    period: "2024 - Present",
    description:
      "Active member of the Student Activities Committee, supporting student engagement initiatives and contributing creative event ideas that improved IEEE program success.",
    icon: Handshake,
  },
  {
    title: "Event Volunteer & Anchor",
    period: "2024",
    description:
      "Volunteered in major events including Evolvex, Techlite, and NKSS flagship event (WIE collaboration). Anchored Evolvex, enhancing public speaking and stage confidence.",
    icon: Mic,
  },
  {
    title: "Paper Presentation & Technical Activities",
    period: "Nov 2024",
    description:
      "Presented on 'Digital Dopamine & Cognitive Decline' at IEEE COMSOC Society. Attended SPACE Workshop by IEEE AESS Bangalore Section, gaining insights into aerospace systems.",
    icon: FileText,
  },
  {
    title: "Robotics & Technical Competitions",
    period: "2024 - 2025",
    description:
      "Participated in 19th ISTE Karnataka State-Level Student Convention (PESCE, Mandya), Yukti VTU Fest (Belagavi), and RoboRage 2025 (BIET, Davanagere).",
    icon: Trophy,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Experience</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Leadership roles, volunteering, and technical activities shaping my professional journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="h-full overflow-hidden border-primary/10 hover:border-primary/40 hover:shadow-xl transition-all duration-300 group bg-card/80">
                <CardHeader className="pb-3">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="bg-primary/10 p-3 rounded-full group-hover:bg-primary/20 transition-colors">
                      <exp.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-semibold leading-tight">{exp.title}</CardTitle>
                      <CardDescription className="text-xs mt-1 font-medium">{exp.period}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground leading-relaxed text-center">{exp.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
