export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-background/50"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-foreground/70 leading-relaxed">
            <p className="text-lg">
              I'm a passionate developer with a love for creating digital
              experiences that make a difference. With expertise in both
              frontend and backend development, I bring ideas to life through
              code.
            </p>
            <p className="text-lg">
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or sharing knowledge with
              the developer community.
            </p>
            <p className="text-lg">
              I believe in writing clean, maintainable code and always strive to
              learn and grow as a developer.
            </p>
          </div>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-foreground/5 border border-foreground/10">
              <h3 className="font-semibold text-foreground mb-2">
                Education
              </h3>
              <p className="text-foreground/70">
                Bachelor's in Computer Science
              </p>
              <p className="text-sm text-foreground/50">University Name</p>
            </div>
            <div className="p-6 rounded-2xl bg-foreground/5 border border-foreground/10">
              <h3 className="font-semibold text-foreground mb-2">
                Experience
              </h3>
              <p className="text-foreground/70">
                X+ years of professional development
              </p>
              <p className="text-sm text-foreground/50">
                Building scalable web applications
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

