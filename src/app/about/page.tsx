import Image from "next/image";
import Link from "next/link";
import { Target, Lightbulb, Heart } from "lucide-react";

const principles = [
  {
    icon: <Target className="h-8 w-8 text-amber-600" />,
    title: "Craft",
    description: "Well-made furniture and finishes from local makers, built to last.",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-amber-600" />,
    title: "Clarity",
    description: "One brief, one plan, one team, so you always know what happens next.",
  },
  {
    icon: <Heart className="h-8 w-8 text-amber-600" />,
    title: "Care",
    description: "We treat your space and your budget as if they were our own.",
  },
];

// Add `image: "/team/name.jpg"` per member later and swap the initial block for <Image />.
const team = [
  { name: "Collin Njogu", role: "Founder & Lead Designer", bg: "bg-gray-800" },
  { name: "Emmanuel Ambundo", role: "Senior Interior Architect", bg: "bg-amber-600" },
  { name: "Susan Wanjiru", role: "Creative Director", bg: "bg-gray-600" },
  { name: "David Kimani", role: "Project Manager", bg: "bg-amber-700" },
];

const stats = [
  { number: "5+", label: "Years of experience" },
  { number: "5+", label: "Design awards" },
];

const eyebrow = "text-sm font-semibold tracking-widest uppercase text-amber-700 mb-4";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className={eyebrow}>About us</p>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            A studio built on <span className="text-amber-700">listening.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-lg">
            SteonInterior designs homes and workplaces in Kenya. We start with how you live and
            work, then choose, source and install every piece ourselves.
          </p>
        </div>

        <div className="relative h-[420px] lg:h-[520px] rounded-t-[200px] rounded-b-2xl overflow-hidden bg-gray-200">
          <Image
            src="/home.webp"
            alt="Living room interior designed by our studio"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>What we stand for</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Three principles</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {principles.map((item) => (
              <div
                key={item.title}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={eyebrow}>The team</p>
          <h2 className="text-4xl font-bold text-gray-900 mb-12">The people behind the rooms</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name}>
                <div
                  className={`${member.bg} aspect-[4/5] rounded-2xl mb-4 flex items-center justify-center`}
                  aria-hidden="true"
                >
                  <span className="text-6xl font-bold text-white/90">{member.name[0]}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center gap-16 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-5xl font-bold text-amber-400 mb-2">{stat.number}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-amber-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Let's talk about your space.
          </h2>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-amber-700 font-bold rounded-full hover:bg-gray-100 transition"
          >
            Book a consultation
          </Link>
        </div>
      </section>
    </div>
  );
}