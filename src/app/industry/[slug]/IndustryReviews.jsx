import Image from "next/image";
import { Star } from "lucide-react";
import "./industry-reviews.css";

const samples = [
  {
    name: "Mira Anand", role: "Founder, apparel label", rating: 5,
    portrait: "women-44.jpg",
    text: "The team asked to see our most common exchange requests before planning the shoot. That’s how we ended up showing the same dress on two different heights.",
  },
  {
    name: "Raghav Batra", role: "Owner, boutique hotel", rating: 4,
    portrait: "men-32.jpg",
    text: "I liked that they tried booking a room from their own phones. They spotted where guests were losing their dates and worked through the fix with our booking partner.",
  },
  {
    name: "Tanvi Rao", role: "Marketing lead, software company", rating: 5,
    portrait: "women-68.jpg",
    text: "They sat in on two sales calls before writing our demo page. The first draft already sounded like a conversation we’d have with a buyer.",
  },
  {
    name: "Nikhil Sethi", role: "Director, furniture showroom", rating: 5,
    portrait: "men-52.jpg",
    text: "Our salespeople kept sending sofa measurements over WhatsApp. The new diagrams answer those questions right on the page, and we still use them in the showroom.",
  },
  {
    name: "Isha Menon", role: "Co-founder, beauty brand", rating: 4,
    portrait: "women-47.jpg",
    text: "It took a couple of rounds to get the lighting right. I’m glad they listened. The shades in the final videos look like the ones you see at our counter.",
  },
  {
    name: "Dev Malhotra", role: "Owner, fitness studio", rating: 5,
    portrait: "men-75.jpg",
    text: "Every Monday we looked at who actually came in for a trial. That small change helped us decide which class timings to promote the following week.",
  },
  {
    name: "Aditi Shah", role: "Publisher, independent press", rating: 4,
    portrait: "women-79.jpg",
    text: "Our paperback release moved at short notice. They switched the launch posts over to a sample chapter and kept readers updated until the books arrived.",
  },
];

function ReviewGroup({ duplicate }) {
  return (
    <div className="industry-review-group" aria-hidden={duplicate}>
      {samples.map(({ name, role, rating, text, portrait }) => (
        <figure key={name}>
          <div className="industry-review-stars" role="img" aria-label={rating + " out of 5 stars"}>
            {[1, 2, 3, 4, 5].map(n => (
              <Star key={n} size={17} aria-hidden="true" fill={n <= rating ? "currentColor" : "none"} />
            ))}
          </div>
          <blockquote>“{text}”</blockquote>
          <figcaption>
            <Image src={`/images/sample-profiles/${portrait}`} alt="" width={44} height={44} unoptimized />
            <div><strong>{name}</strong>{role}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function IndustryReviews() {
  return (
    <section className="industry-reviews" aria-labelledby="industry-reviews-title" data-nosnippet="">
      <header>
        <h2 id="industry-reviews-title">Example client feedback</h2>
        <p>These fictional examples illustrate the kinds of decisions we discuss during a project.</p>
        <small>All names, photos and ratings are illustrative.</small>
      </header>
      <div className="industry-review-window" role="region" aria-label="Sample client reviews" tabIndex={0}>
        <div className="industry-review-track">
          <ReviewGroup />
          <ReviewGroup duplicate />
        </div>
      </div>
    </section>
  );
}
