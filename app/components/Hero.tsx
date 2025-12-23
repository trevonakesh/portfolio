export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full bg-foreground/10 text-foreground/80 text-sm font-medium mb-6">
            Welcome to my portfolio
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Your Name
          </span>
        </h1>
        <h2 className="text-2xl md:text-4xl font-semibold mb-8 text-foreground/80">
          Full Stack Developer
        </h2>
        <p className="text-lg md:text-xl text-foreground/60 mb-12 max-w-2xl mx-auto leading-relaxed">
          I build beautiful, functional web applications with modern
          technologies. Passionate about creating seamless user experiences and
          clean, maintainable code.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-4 bg-foreground text-background rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-foreground/20 rounded-full font-medium hover:border-foreground/40 transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}

