"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 min-h-screen flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{opacity:0,x:-50}}
          animate={{opacity:1,x:0}}
          transition={{duration:0.8}}
        >

          <h1 className="text-6xl font-extrabold text-white leading-tight">
            Learn
            <span className="text-cyan-400"> AI</span>,
            <br/>
            Build Your
            <span className="text-cyan-400"> Future</span>
          </h1>

          <p className="text-slate-300 mt-8 text-xl leading-8">
            India's next generation AI learning platform.
            Learn Artificial Intelligence, Python, Linux,
            Data Science, Prompt Engineering and become
            job ready with internships and certifications.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-cyan-500 hover:bg-cyan-600 transition text-white px-8 py-4 rounded-xl font-semibold">
              Explore Courses
            </button>

            <button className="border border-cyan-400 text-cyan-400 px-8 py-4 rounded-xl">
              Watch Demo
            </button>

          </div>

        </motion.div>

        <motion.div
          initial={{opacity:0,x:60}}
          animate={{opacity:1,x:0}}
          transition={{duration:1}}
        >

          <img
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900"
            className="rounded-3xl shadow-2xl"
          />

        </motion.div>

      </div>

    </section>
  );
}