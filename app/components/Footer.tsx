export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-foreground/10">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-foreground/60">
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

