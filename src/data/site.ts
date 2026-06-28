import type { Project, Review, Service } from "@/types/site";

export const business = {
  name: "Albert's Granite & Landscaping LLC",
  shortName: "Albert's Landscaping",
  tagline: "Landscaping, Sprinklers, Fencing & Yard Renovations",
  cityLine: "Kennewick, WA and the Tri-Cities area",
  phone: "(509) 778-1285",
  phoneHref: "tel:+15097781285",
  email: "alberts.gl@hotmail.com",
  emailHref: "mailto:alberts.gl@hotmail.com",
  address: "202144 E Sr 397, Kennewick, WA 99337",
  facebook: "Albert's Granite & Landscaping LLC",
  recommendation: "100% recommended from Facebook reviews",
  language: "Spanish and English"
};

export const serviceAreas = [
  "Kennewick, WA",
  "Richland, WA",
  "Pasco, WA",
  "Finley, WA",
  "Benton City, WA",
  "Burbank, WA",
  "Umatilla, OR",
  "Irrigon, OR",
  "Hermiston, OR",
  "Pendleton, OR"
];

export const services: Service[] = [
  {
    title: "Landscaping & Yard Renovations",
    description:
      "Full yard refreshes, cleanup, grading, rock, border work, sod, beds and finished outdoor spaces that feel clean and usable again."
  },
  {
    title: "Sprinkler & Irrigation Repair",
    description:
      "Troubleshooting, sprinkler repairs, pipe repair, irrigation fixes and help getting older systems working the way they should."
  },
  {
    title: "Vinyl Fencing",
    description:
      "Fence posts, panels, gates and clean vinyl installs for privacy, curb appeal and a more finished backyard."
  },
  {
    title: "Rock, Gravel & Curbing",
    description:
      "Decorative rock, gravel areas, shed pads, perimeter rock and concrete curbing for clean edges and easier upkeep."
  },
  {
    title: "Sod Installation",
    description:
      "Ground prep, leveling and sod installation for homeowners who want a greener, cleaner yard without waiting on seed."
  },
  {
    title: "Trees, Shrubs & Cleanup",
    description:
      "Trimming overgrown trees and shrubs, clearing rocks, cleaning up beds and getting the property ready for the next step."
  }
];

export const projects: Project[] = [
  {
    title: "Vinyl Fence Installation",
    eyebrow: "Fence project",
    description:
      "A clean vinyl fence project with posts, panels and finish work around the side yard.",
    image: "/images/vinyl-fence-main.jpg",
    images: [
      "/images/vinyl-fence-work-1.jpg",
      "/images/vinyl-fence-work-2.jpg",
      "/images/vinyl-fence-work-3.jpg"
    ]
  },
  {
    title: "Backyard Renovation",
    eyebrow: "Rock, leveling and finish work",
    description:
      "Backyard renovation work with rock, ground cleanup, leveling and a more usable finished space.",
    image: "/images/backyard-renovation.jpg"
  },
  {
    title: "New Landscaping",
    eyebrow: "Fresh curb appeal",
    description:
      "New landscaping work around the home with a cleaner approach to the front and side areas.",
    image: "/images/new-landscaping.jpg"
  }
];

export const galleryImages = [
  { src: "/images/gallery-fence-finished.jpg", alt: "Finished white vinyl fence" },
  { src: "/images/gallery-fence-side.jpg", alt: "Side yard vinyl fence" },
  { src: "/images/gallery-fence-process.jpg", alt: "Fence work in progress" },
  { src: "/images/gallery-fence-posts.jpg", alt: "Fence posts being installed" },
  { src: "/images/gallery-yard.jpg", alt: "Yard area before landscaping" },
  { src: "/images/gallery-home-front.jpg", alt: "Home and yard project" }
];

export const reviews: Review[] = [
  {
    name: "Jennifer McDonald",
    date: "Facebook recommendation",
    quote:
      "Albert did a great job on our yard project. Price was what he quoted, showed up when he said he would be there and the finished product was beautiful."
  },
  {
    name: "Bonnie Berry",
    date: "Facebook recommendation",
    quote:
      "Met with Alberto on a Friday to repair underground sprinklers that hadn't worked in years. He and his crew were there the following Monday."
  },
  {
    name: "Shelby Swenson",
    date: "Facebook recommendation",
    quote:
      "They cleared out the rocks, leveled out the ground, added rock, concrete curbing and put down sod. It looks amazing."
  },
  {
    name: "Jackie Martinez",
    date: "Facebook recommendation",
    quote: "Timely, professional and quality work. Highly recommend."
  },
  {
    name: "LeeAnn Lamphiear",
    date: "Facebook recommendation",
    quote:
      "He finished everything in a timely manner and it was all done to our satisfaction. Albert was knowledgeable and a good communicator."
  },
  {
    name: "Robert Linda",
    date: "Facebook recommendation",
    quote:
      "From start to finish, the experience was amazing. The team arrived on time, worked with great attention to detail and made sure everything was done perfectly."
  }
];
