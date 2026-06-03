const stats = [
  { value: "8+", label: "Shopify Projects" },
  { value: "100%", label: "Responsive" },
  { value: "React", label: "Front-End" },
  { value: "Clean", label: "Code Quality" },
];

export function StatsBar() {
  return (
    <section className="py-12 relative overflow-hidden">
      {/* Subtle gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center group">
              <p className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
