const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Designer",
    company: "TechFlow Inc.",
    image: "/images/testmonials/professional-woman-smiling.png",
    content:
      "The attention to detail and quality of work exceeded all our expectations. Our project was delivered on time and the results speak for themselves.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "CEO",
    company: "StartupHub",
    image: "/images/testmonials/professional-man-smiling.png",
    content:
      "Working with this team has been transformative for our business. Their innovative approach and dedication to excellence is unmatched.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "GrowthLabs",
    image: "/images/testmonials/professional-woman-portrait.png",
    content:
      "Absolutely phenomenal experience from start to finish. The level of professionalism and creativity brought our vision to life perfectly.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "CTO",
    company: "CloudScale",
    image: "/images/testmonials/professional-man-portrait.png",
    content:
      "Impressive technical expertise combined with excellent communication. They understood our needs and delivered a solution that exceeded expectations.",
    rating: 5,
  },
  {
    name: "Jennifer Taylor",
    role: "Founder",
    company: "Innovate Co.",
    image: "/images/testmonials/professional-woman-headshot.png",
    content:
      "The best decision we made was partnering with this team. Their strategic thinking and execution have been game-changing for our company.",
    rating: 5,
  },
  {
    name: "Alex Martinez",
    role: "Operations Manager",
    company: "Efficiency Pro",
    image: "/images/testmonials/professional-person-smiling.png",
    content:
      "Outstanding service and remarkable results. They took time to understand our unique challenges and crafted solutions that truly work.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-background py-20 px-4 sm:px-6 lg:px-8 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 text-center lg:mb-16">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            Trusted by industry leaders and growing businesses worldwide. Here's
            what they have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:shadow-lg sm:p-8"
            >
              {/* Stars Rating */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 fill-amber-400"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mb-6 flex-grow">
                <p className="text-pretty text-base leading-relaxed text-card-foreground">
                  "{testimonial.content}"
                </p>
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 ">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-border transition-all duration-300 group-hover:ring-primary sm:h-14 sm:w-14"
                />
                <div className="flex flex-col">
                  <cite className="not-italic font-semibold text-card-foreground">
                    {testimonial.name}
                  </cite>
                  <span className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="mt-12 text-center lg:mt-16">
          <p className="mb-4 text-base text-muted-foreground sm:text-lg">
            Ready to join our satisfied clients?
          </p>
          <button className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:px-8 sm:text-base">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
}
