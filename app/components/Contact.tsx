"use client";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
          Get In Touch
        </h2>
        <p className="text-lg text-foreground/60 mb-12">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your visions.
        </p>
        <div className="space-y-6">
          <a
            href="mailto:your.email@example.com"
            className="block p-6 rounded-2xl bg-foreground/5 border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/10 transition-all duration-300"
          >
            <h3 className="font-semibold text-foreground mb-2">Email</h3>
            <p className="text-foreground/70">your.email@example.com</p>
          </a>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors font-medium"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors font-medium"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors font-medium"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

