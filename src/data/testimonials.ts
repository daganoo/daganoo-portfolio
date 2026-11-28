import type { Testimonial } from "../types";

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Abraham",
    role: "Upwork Client",
    content:
      "Marouane was professional, responsive, and easy to work with throughout the project. He communicated clearly, understood the requirements, and delivered a clean, modern website. He was solution-oriented, paid attention to detail.",
    rating: 5,
    platform: "upwork",
  },
  {
    id: "2",
    name: "Client",
    role: "Upwork Client",
    content:
      "He demonstrated strong technical knowledge, paid close attention to details, and was committed to delivering quality results. Communication was clear, and he was responsive to requirements.",
    rating: 5,
    platform: "upwork",
  },
  {
    id: "3",
    name: "Eigio",
    role: "Upwork Client",
    content: [
      "Working with him has been an incredibly positive and rewarding experience. He is a highly skilled, knowledgeable, and versatile developer with expertise in full-stack development, backend architecture, database management, API integrations, networking, VPN technologies, server infrastructure, automation, and SaaS development.",
      "What truly sets him apart is his ability to understand complex requirements, think critically, and transform ambitious ideas into functional solutions. He goes beyond simply writing code by offering valuable recommendations, identifying potential challenges, and contributing to the overall success of the project.",
      "Throughout our collaboration, he demonstrated exceptional patience, adaptability, professionalism, and problem-solving abilities. His honesty, transparency, and consideration for his clients' time, resources, and budget are qualities that are increasingly difficult to find.",
      "He genuinely cares about the projects he works on and understands the challenges entrepreneurs and startups face. His willingness to share knowledge, accommodate evolving requirements, and tackle complex technical challenges makes him an incredibly valuable technical partner.",
      "Beyond his technical expertise, he is a wonderful human being who brings integrity, understanding, and a personal touch to every interaction.",
      "I would highly recommend him to anyone looking for a talented developer, a creative problem-solver, and a trustworthy long-term technical partner. I'm genuinely grateful for his contributions and would gladly work with him again.",
      "An exceptional professional and an even better person. Well-deserved five stars!",
    ].join("\n\n"),
    rating: 5,
    platform: "upwork",
  },
];

export const testimonialsCopy = {
  readMore: "Read full review",
  close: "Close review",
  dialogTitle: (name: string) => `Review from ${name}`,
};
