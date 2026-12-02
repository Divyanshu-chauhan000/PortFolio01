import React from "react";
import myPic from "../assets/images/myPic.jpeg";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaGithub, FaArrowRight } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

const socialLinks = [
  {
    icon: <FaInstagram />,
    href: "https://www.instagram.com/chauhan_divyanshu_000_/",
    name: "Instagram",
  },
  {
    icon: <CiLinkedin />,
    href: "https://www.linkedin.com/in/divyanshu-chauhan-bb08a3291/",
    name: "LinkedIn",
  },
  {
    icon: <FaGithub />,
    href: "https://github.com/Divyanshu-chauhan000",
    name: "GitHub",
  },
];

const Hero = () => (
  <section id="home" className="pb-12 pt-28 sm:pb-14 sm:pt-32">
    <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 min-[900px]:grid-cols-[1.2fr_0.8fr] min-[900px]:gap-14">
      <div className="order-1 text-center min-[900px]:text-left">
        <p className="section-label flex items-center justify-center gap-2 min-[900px]:justify-start">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          Uttar Pradesh, India <span aria-hidden="true">·</span> Open to opportunities
        </p>

        <h1 className="mt-5 text-[clamp(2.65rem,5.1vw,3.8rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-white">
          Hi, I&apos;m
          <span className="mt-1 block">Divyanshu Chauhan.</span>
        </h1>

        <p className="mt-5 text-xl font-medium tracking-tight text-gray-300 sm:text-2xl">
          Full-stack developer
        </p>

        <p className="section-copy mx-auto mt-4 max-w-[34rem] text-[15px] sm:text-base min-[900px]:mx-0">
          I build responsive web applications and APIs with React, Node.js, and SQL.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row min-[900px]:justify-start">
          <NavLink to="/projects" className="button-primary">
            View projects <FaArrowRight className="text-xs" />
          </NavLink>
          <NavLink to="/contact" className="button-secondary">
            Contact me
          </NavLink>
        </div>

        <div className="mt-7 flex items-center justify-center gap-5 min-[900px]:justify-start">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 transition-colors hover:text-white"
              aria-label={social.name}
              title={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="order-2 mx-auto w-full max-w-[330px] min-[900px]:max-w-[360px]">
        <div className="hero-photo-frame aspect-[4/5] overflow-hidden rounded-xl">
          <img
            className="h-full w-full object-cover object-center"
            loading="eager"
            src={myPic}
            alt="Divyanshu Chauhan"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
