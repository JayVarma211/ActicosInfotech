import { useRef } from "react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "../components/Icon.jsx";
import PageHero from "./PageHero.jsx";
import usePageMeta from "./usePageMeta.js";

import shital from "../assets/images/team/shital.jpeg";
import deepak from "../assets/images/team/deepak.jpeg";
import priyank from "../assets/images/team/priyank.jpeg";
import ganesh from "../assets/images/team/ganesh.jpeg";
import jatin from "../assets/images/team/jatin.jpeg";
import shon from "../assets/images/team/shon.jpeg";

const departments = [
  {
    title: "Management",
    description: "Direction, planning and accountability across the business.",
    members: [
      {
        name: "Ganesh",
        role: "Management",
        bio: "Business direction, planning and accountability across engagements.",
        image: ganesh
      },
      {
        name: "Shital",
        role: "Management",
        bio: "Operations, people and day-to-day coordination across teams.",
        image: shital
      },
      {
        name: "Riya Mehta",
        role: "Operations Lead",
        bio: "Coordinates internal operations and keeps delivery on track.",
        demo: true
      },
      {
        name: "Kunal Shah",
        role: "Finance Manager",
        bio: "Handles finance, reporting and commercial processes.",
        demo: true
      }
    ]
  },
  {
    title: "Development",
    description: "Engineering, web, mobile and product delivery.",
    members: [
      {
        name: "Deepak",
        role: "Development",
        bio: "Engineering and product delivery, from build to launch.",
        image: deepak
      },
      {
        name: "Arjun Patel",
        role: "Full-stack Developer",
        bio: "Builds web applications and connects front-end and back-end services.",
        demo: true
      },
      {
        name: "Meera Joshi",
        role: "Frontend Developer",
        bio: "Turns designs into responsive, accessible interfaces.",
        demo: true
      },
      {
        name: "Rohan Desai",
        role: "Backend Developer",
        bio: "Works on data models, services and integrations.",
        demo: true
      }
    ]
  },
  {
    title: "Sales",
    description: "New business, partnerships and client relationships.",
    members: [
      {
        name: "Priyank",
        role: "Sales",
        bio: "New business, client conversations and account relationships.",
        image: priyank
      },
      {
        name: "Aditya Menon",
        role: "Business Development",
        bio: "Works with new prospects and early-stage conversations.",
        demo: true
      },
      {
        name: "Pooja Iyer",
        role: "Account Manager",
        bio: "Manages client accounts and ongoing relationships.",
        demo: true
      },
      {
        name: "Rahul Verma",
        role: "Partnerships",
        bio: "Develops partner relationships and channel opportunities.",
        demo: true
      }
    ]
  },
  {
    title: "Marketing",
    description: "Brand, campaigns, content and growth.",
    members: [
      {
        name: "Jatin",
        role: "Marketing",
        bio: "Brand, campaigns and content across digital channels.",
        image: jatin
      },
      {
        name: "Ananya Ghosh",
        role: "Brand Strategist",
        bio: "Shapes brand positioning and campaign direction.",
        demo: true
      },
      {
        name: "Vivaan Bhatt",
        role: "Content Lead",
        bio: "Plans and produces content for campaigns and channels.",
        demo: true
      },
      {
        name: "Ishita Nair",
        role: "Campaign Manager",
        bio: "Runs campaigns and coordinates delivery across teams.",
        demo: true
      }
    ]
  },
  {
    title: "Digital",
    description: "Digital products, performance and online experiences.",
    members: [
      {
        name: "Shon",
        role: "Digital",
        bio: "Digital products, performance and online experiences.",
        image: shon
      },
      {
        name: "Kabir Malhotra",
        role: "Performance Marketer",
        bio: "Manages paid campaigns and performance reporting.",
        demo: true
      },
      {
        name: "Tara Singh",
        role: "SEO Specialist",
        bio: "Works on search visibility and content structure.",
        demo: true
      },
      {
        name: "Dev Kulkarni",
        role: "Analytics",
        bio: "Tracks performance and turns data into decisions.",
        demo: true
      }
    ]
  }
];

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

export default function Team() {
  const teamRef = useRef(null);

  usePageMeta(
    "Our Team — Acticos Infotech LLP",
    "Meet the people behind Acticos Infotech LLP across management, development, sales, marketing and digital."
  );

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.utils.toArray(".dept-block", teamRef.current).forEach((block) => {
      const q = gsap.utils.selector(block);
      const direction = block.matches(":nth-child(even)") ? 1 : -1;

      ScrollTrigger.create({
        trigger: block,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.from(q(".dept-head > *"), {
            x: 18 * direction,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out"
          });
          gsap.from(q(".dept-person"), {
            y: 16,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
            delay: 0.08,
            clearProps: "transform"
          });
        }
      });
    });
  }, { scope: teamRef });

  return (
    <>
      <PageHero
        eyebrow="Company · Team"
        title={<>The People Behind the <em>Possibilities</em>.</>}
        lede="Great solutions begin with great people. At Acticos Infotech LLP, we combine technical knowledge, creative thinking and collaborative problem-solving to deliver meaningful work."
        actions={
          <Link className="btn" to="/careers">
            View careers <span className="btn-ico"><Icon name="arrow" /></span>
          </Link>
        }
      />

      <section ref={teamRef} className="p-section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our teams</p>
              <h2 className="section-title">Different teams. One shared <em>goal</em>.</h2>
            </div>
            <p className="section-lede">
              Our team brings together different skill sets and perspectives, working toward one common goal:
              helping businesses move forward.
            </p>
          </div>

          <div className="dept-list">
            {departments.map((department, index) => (
              <section className="dept-block" key={department.title}>
                <div className="dept-head">
                  <span className="dept-num">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{department.title}</h3>
                  <p>{department.description}</p>
                  <span className="dept-count">{department.members.length} members</span>
                </div>

                <div className="dept-people">
                  {department.members.map((person, personIndex) => (
                    <article className="dept-person" key={person.name}>
                      <div className="dept-photo">
                        {person.image ? (
                          <img src={person.image} alt={person.name} />
                        ) : (
                          <div className={`dept-monogram mono-${personIndex % 3}`}>
                            <span>{initials(person.name)}</span>
                          </div>
                        )}
                      </div>
                      <div className="dept-person-meta">
                        <span className="dept-role">{person.role}</span>
                        <h4>{person.name}</h4>
                        <p>{person.bio}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="team-note">
            Demo profiles are shown for layout. They will be replaced with the full Acticos team.
          </p>
        </div>
      </section>

      <section className="p-section p-section--paper">
        <div className="wrap">
          <div className="page-cta">
            <div>
              <p className="eyebrow">Join the journey</p>
              <h3>Want to be part of our journey?</h3>
              <p>Explore opportunities across technology, design, marketing and operations at Acticos.</p>
            </div>
            <Link className="btn" to="/careers">
              View Careers <span className="btn-ico"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
