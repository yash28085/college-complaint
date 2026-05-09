export default function CTASection() {
  return (
    <section className="w-full py-20 px-4 sm:py-32 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-900 dark:to-purple-900">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ready to get started?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join thousands of users who are already using our platform to build amazing things.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-full bg-white text-blue-600 font-semibold hover:bg-blue-50 transition-colors">
            Start Free Trial
          </button>
          <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors">
            Schedule Demo
          </button>
        </div>
      </div>
    </section>
  );
}
