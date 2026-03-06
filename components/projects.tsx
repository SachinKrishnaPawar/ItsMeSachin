"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const projects = [
  {
    title: "IoT-Based Anti-Sleep Alarm for Drivers",
    year: "2023",
    description:
      "An Arduino-based safety system designed to detect driver drowsiness using sensors. When fatigue signs are detected, it triggers real-time audio and visual alerts to prevent accidents caused by drowsy driving.",
    image: "/images/project-anti-sleep.jpg",
    tags: ["Arduino", "IoT", "Sensors", "Safety"],
  },
  {
    title: "Accident Detection & Alert System",
    year: "2024",
    description:
      "An intelligent Arduino and GSM-based emergency response system that automatically detects vehicle accidents using impact sensors and transmits location-based emergency alerts to predefined contacts and emergency services.",
    image: "/images/project-accident-detection.jpg",
    tags: ["Arduino", "GSM", "GPS", "Emergency"],
  },
  {
    title: "ParaCare – Smart Health Monitoring",
    year: "2025",
    description:
      "An ESP32-powered IoT healthcare solution enabling continuous remote patient monitoring. The system tracks vital signs in real-time and sends instant alerts to caregivers when anomalies are detected.",
    image: "/images/project-paracare.jpg",
    tags: ["ESP32", "IoT", "Healthcare", "Real-time"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Projects</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A showcase of my engineering projects combining embedded systems, IoT, and real-world problem solving.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="h-full overflow-hidden group hover:shadow-2xl transition-all duration-500 border-primary/10 hover:border-primary/30 bg-card/80">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge className="font-bold bg-primary text-primary-foreground shadow-lg">
                      {project.year}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-primary transition-colors leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
