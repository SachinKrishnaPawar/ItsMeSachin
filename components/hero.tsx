"use client"

import { motion } from "framer-motion"
import { ArrowDown, Cpu, Wifi, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Hero() {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-16">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      </div>

      {/* Floating tech icons */}
      <motion.div
        className="absolute top-1/4 left-[15%] text-primary/20"
        animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cpu className="h-12 w-12 md:h-16 md:w-16" />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-[15%] text-primary/20"
        animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Wifi className="h-10 w-10 md:h-14 md:w-14" />
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 left-[20%] text-primary/20"
        animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Zap className="h-8 w-8 md:h-12 md:w-12" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <Avatar className="h-40 w-40 md:h-48 md:w-48 lg:h-52 lg:w-52 border-4 border-primary/40 mx-auto shadow-2xl ring-4 ring-primary/10 ring-offset-2 ring-offset-background">
            <AvatarImage
              src="/images/profile.jpg"
              alt="Sachin Krishna Pawar"
              className="object-cover"
            />
            <AvatarFallback className="text-4xl md:text-5xl font-bold">SKP</AvatarFallback>
          </Avatar>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground"
        >
          Sachin Krishna Pawar
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-px w-8 bg-primary/50" />
          <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-primary tracking-wide uppercase">
            ECE Undergrad
          </p>
          <span className="h-px w-8 bg-primary/50" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
        >
          Excited to share my journey with you
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button onClick={scrollToAbout} size="lg" className="rounded-full group px-8 py-6 text-base">
            Explore My Work
            <ArrowDown className="ml-2 h-5 w-5 group-hover:animate-bounce" />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
