import { Heart } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-4 border-t">
      <div className="container mx-auto max-w-5xl text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-1">
          © {currentYear} Sachin K Pawar. Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> and passion.
        </p>
      </div>
    </footer>
  )
}
