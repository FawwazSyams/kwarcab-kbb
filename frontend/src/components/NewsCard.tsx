"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface NewsCardProps {
  image: string;
  date: string;
  title: string;
  excerpt: string;
  badgeColor?: "primary" | "dark";
  delay?: number;
}

export default function NewsCard({
  image,
  date,
  title,
  excerpt,
  badgeColor = "primary",
  delay = 0,
}: NewsCardProps) {
  const badgeClass =
    badgeColor === "dark"
      ? "bg-pramuka-brown-dark text-white"
      : "bg-primary text-white";

  return (
    <motion.div
      className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 flex flex-col cursor-pointer"
      style={{ boxShadow: "0 4px 20px rgb(0,0,0,0.04)" }}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: delay * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -14,
        boxShadow: "0 20px 50px rgb(0,0,0,0.12)",
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 22,
        },
      }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </motion.div>
        <span
          className={`absolute top-4 left-4 ${badgeClass} text-xs font-bold px-4 py-1.5 rounded-full shadow-md backdrop-blur-md`}
        >
          {date}
        </span>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-grow">
        <h4 className="text-xl font-extrabold text-pramuka-brown-dark mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300 leading-snug">
          {title}
        </h4>
        <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
          {excerpt}
        </p>
        <a
          href="#"
          className="inline-flex items-center text-sm font-bold text-pramuka-brown-dark hover:text-primary transition-colors mt-auto"
        >
          Baca Selengkapnya{" "}
          <motion.span
            className="ml-2"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            →
          </motion.span>
        </a>
      </div>
    </motion.div>
  );
}
