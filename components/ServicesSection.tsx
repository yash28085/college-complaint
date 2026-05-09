interface Service {
  number: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    number: "01",
    title: "Cloud Hosting",
    description: "Deploy your applications on our reliable cloud infrastructure with 99.9% uptime guarantee.",
  },
  {
    number: "02",
    title: "Database Management",
    description: "Manage your data with our powerful database solutions and real-time synchronization.",
  },
  {
    number: "03",
    title: "API Development",
    description: "Build robust APIs with our comprehensive API framework and documentation.",
  },
  {
    number: "04",
    title: "Analytics & Monitoring",
    description: "Track performance metrics and gain insights with advanced analytics tools.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-20 px-4 sm:py-32 sm:px-6 lg:px-8 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-950 dark:text-white mb-4">
            Our Services
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex gap-6 p-8 rounded-lg bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                {service.number}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-semibold text-zinc-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
