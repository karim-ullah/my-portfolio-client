import { Button } from "@heroui/react";
import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen py-16">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* left */}
        <div>
          <span className="w-2 h-2 rounded-full bg-[#1e293b] px-4 py-1.5 text-sm font-medium border border-[#E2E8F0]">
            Available for new projects
          </span>
          <h5 className="mt-8 mb-2 font-semibold">Hello, I'm</h5>
          <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.02] mb-5">
            <span>Karim</span> <span className="text-blue-600">Ullah</span>
          </h1>

          <div className="flex items-center gap-2 mb-7">
            <div className="w-8 h-1 bg-blue-600"></div>
            <h4 className="text-xl font-semibold">
              Full Stack MERN & Next.js Developer
            </h4>
          </div>

          <p className="mb-10 text-slate-300">
            I build scalable, high-performance web applications — from <br />{" "}
            database architecture to polished UIs. 5+ years shipping <br />{" "}
            products that users love and businesses rely on.
          </p>

          <div className="space-x-3">
            <Button className={"bg-blue-600"}>View Projects</Button>
            <Button className={"border border-foreground"}>Lets Talk</Button>
          </div>
        </div>
        {/* Right */}
        <div className="relative justify-self-end p-20">
          <div className="shadow-[0_0_45px_16px_rgba(37,99,235,0.5)] rounded-2xl">
            <Image
              className="rounded-2xl"
              src={
                "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=700&h=700&fit=crop&auto=format"
              }
              width={400}
              height={400}
              alt="hero img"
            ></Image>
          </div>

          <div className="absolute bottom-25 left-24 bg-slate-900/80 backdrop-blur-md p-4 border border-slate-700/60 rounded-2xl">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <div className="text-green-400 mb-1">
              $ <span className="text-white">whoami</span>
            </div>
            <div className="text-blue-400 mb-1">
              Alex Rivera — Full Stack Developer
            </div>

            <div className="text-slate-500 mb-2">
              5+ yrs · Next.js · MERN · React.js
            </div>
            <div className="flex items-center gap-1 text-green-400">
              <span>$</span>
              <span className="text-white animate-pulse">_</span>
            </div>
          </div>

          {/* right badge area */}

          <div className="absolute top-10 left-36 rounded-full bg-[#1e293b] px-5 py-1 text-xs font-medium border border-[#E2E8F0] flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> Next.js
          </div>

          <div className="absolute top-10 right-36 rounded-full bg-[#1e293b] px-5 py-1 text-xs font-medium border border-[#E2E8F0] flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> React
          </div>

          <div className="absolute -left-6 top-36 rounded-full bg-[#1e293b] px-5 py-1 text-xs font-medium border border-[#E2E8F0] flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> React
          </div>

          <div className="absolute -left-10 top-68 rounded-full bg-[#1e293b] px-5 py-1 text-xs font-medium border border-[#E2E8F0] flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> Mongodb
          </div>
          <div className="absolute -left-10 bottom-36 rounded-full bg-[#1e293b] px-5 py-1 text-xs font-medium border border-[#E2E8F0] flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> Tailwind CSS
          </div>


        </div>
      </div>

      {/* corner layer */}
    </section>
  );
};

export default Hero;
