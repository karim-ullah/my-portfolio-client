"use client";

import Image from "next/image";
import { Button } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import { MdOutlineFileDownload } from "react-icons/md";
import { LuArrowDownRight } from "react-icons/lu";
import { profile, socials } from "@/data/portfolio";
import SocialLinks from "@/components/shared/SocialLinks";
import Link from "next/link";

const Hero = () => {
  const prefersReducedMotion = useReducedMotion();
  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: "easeOut" },
      };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.16),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="container grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <motion.div {...motionProps}>
          <p className="inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm font-medium text-sky-200">
            Hello, I am
          </p>
          <h1
            id="hero-title"
            className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-semibold leading-8 text-sky-300">
            {profile.designation}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              as="a"
              href="#projects"
              className="h-12 rounded-lg bg-sky-500 px-6 font-semibold text-slate-950"
              
            >
              <Link className="flex items-center gap-2" href={'#projects'}>View Projects <LuArrowDownRight aria-hidden="true" /></Link>
            </Button>
            <Button
              as="a"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              download
              variant="bordered"
              className="h-12 rounded-lg border-white/15 px-6 font-semibold text-white"
              
            >
             <MdOutlineFileDownload aria-hidden="true" /> Download Resume
            </Button>
          </div>

          <SocialLinks socials={socials} className="mt-8" />
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.1 }}
        >
          <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/40">
            <Image
              src={profile.photo}
              alt="Professional portrait of Karim Ullah"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 520px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-lg border border-white/10 bg-slate-950/90 p-4 shadow-xl shadow-slate-950/40 backdrop-blur">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <p className="mt-3 font-mono text-sm text-slate-300">
              <span className="text-emerald-300">$</span> building scalable MERN products
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
