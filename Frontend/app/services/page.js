
import Link from "next/link";
import { services } from "../data";

const serviceDetails = [
  {
    icon: "▶",
    title: "Video Editing",
    description:
      "Professional editing solutions for creators and businesses looking to present their content with clarity and impact.",
    benefits: [
      "Instagram Reels and YouTube Shorts",
      "Talking-head video editing",
      "Product promotional videos",
      "Captions and subtitles",
      "Transitions and basic color correction",
      "Music synchronization",
    ],
  },
  {
    icon: "▦",
    title: "Excel Data Services",
    description:
      "Structured spreadsheet solutions to help organize information, improve accuracy and make everyday data tasks easier.",
    benefits: [
      "Excel data entry",
      "Data cleaning and formatting",
      "Duplicate removal",
      "Customer data organization",
      "Basic sales reports",
      "Spreadsheet management",
    ],
  },
];

export default function Services() {
  return (
    <>
      <section className="services-hero">
        <p className="section-label">WHAT I OFFER</p>
        <h1>
          Services designed
          <br />
          <span>around your needs.</span>
        </h1>
        <p className="services-lead">
          Practical video editing and Excel data services with
          a focus on quality, accuracy and clear communication.
        </p>
      </section>

      <section className="services-list">
        {serviceDetails.map((service, index) => (
          <article className="service-detail card" key={service.title}>
            <div className="service-detail-top">
              <div className="service-icon">{service.icon}</div>
              <span className="service-index">0{index + 1}</span>
            </div>

            <h2>{service.title}</h2>
            <p>{service.description}</p>

            <h3>What this service includes</h3>

            <ul className="service-benefits">
              {service.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <Link href="/contact" className="btn">
              Discuss Your Project ↗
            </Link>
          </article>
        ))}
      </section>

      <section className="hero home-cta">
        <p className="hero-tag">READY TO GET STARTED?</p>
        <h2 style={{ color: "#ffffff" }}>
          Let's discuss what you need.
        </h2>
        <p>
          Tell me about your project and I'll get back to you.
        </p>
        <Link href="/contact" className="btn">
          Get in Touch ↗
        </Link>
      </section>
    </>
  );
}
