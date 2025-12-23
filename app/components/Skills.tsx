const skills = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "JavaScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Language" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Git", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "AWS", category: "Cloud" },
];

const categories = ["All", "Frontend", "Backend", "Language", "Database", "Tools", "Cloud"];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-foreground">
          Skills & Technologies
        </h2>
        <p className="text-center text-foreground/60 mb-12 text-lg">
          Technologies I work with
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-foreground/5 border border-foreground/10 hover:border-foreground/30 hover:bg-foreground/10 transition-all duration-300 text-center"
            >
              <h3 className="font-semibold text-foreground mb-2">{skill.name}</h3>
              <p className="text-sm text-foreground/50">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

