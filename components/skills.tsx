"use client"

import { motion } from "framer-motion"
import { Code, Cpu, Wrench, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    skills: ["C", "C++", "Embedded C", "Java", "Python (Basics)"],
  },
  {
    title: "Embedded & IoT",
    icon: Cpu,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    skills: ["Arduino", "ESP32", "IoT", "Sensor Interfacing"],
  },
  {
    title: "HDL & Tools",
    icon: Wrench,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    skills: ["Verilog", "VHDL", "Tinkercad", "IBM Cloud"],
  },
  {
    title: "Professional",
    icon: Users,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    skills: ["Leadership", "Communication", "Teamwork", "Mentoring"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Skills</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Technical expertise and professional competencies developed through projects and experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-primary/10 hover:border-primary/40 transition-all duration-300 hover:shadow-xl group bg-card/80">
                <CardHeader className="pb-4 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className={`p-4 rounded-full ${category.bgColor} group-hover:scale-110 transition-transform`}>
                      <category.icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <CardTitle className="text-base font-semibold">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap justify-center gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="px-3 py-1.5 text-xs font-medium"
                      >
                        {skill}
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
