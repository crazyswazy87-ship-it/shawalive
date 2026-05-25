import { useEffect, useState } from "react";

import Topbar from "../components/shared/Topbar";

import mboto from "../../public/assets/k.jpg";
import task from "../../public/assets/kkkk.jpg";
import safi from "../../public/assets/kc.jpg";
import car from "../../public/assets/ks.jpg";
import fisa from "../../public/assets/hh.jpg";
import buby from "../../public/assets/kt.jpg";

import { motion } from "framer-motion";
import Carousel from "../components/shared/Carousel";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const images = [mboto, safi, task, car,  fisa, buby];

const Home = () => {
  const [setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 14000);

    return () => clearInterval(interval);
  }, []);

  return (
    
    <>
      <Topbar />

      <div className="home-con">
       <Carousel />

        <div className="rezi">

         {/* HERO */}
        <section className="mombasa">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-5xl font-bold max-w-5xl leading-tight "
          >
            <span className="worrry">
            Shawa Live
            </span>
          </motion.h1>

        
        </section>

        {/* FEATURES */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-24 px-6 bg-zinc-950"
        >
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-12 worry">
              Socials
            </h2>
          </div>

          <Link
            to="https://www.youtube.com/@ShawaLive"
            className="btn-grad youtube" >
            Youtube
          </Link>

           <Link
            to="https://www.twitch.tv/hellenbosiberry"
            className="btn-grad twitch mazi" >
            Twitch
          </Link>


           <Link
            to="https://www.instagram.com/s_shawa_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            className="btn-grad instagram " >
            Instagram
          </Link>

          <Link
            to="https://www.tiktok.com/@sshawa_?is_from_webapp=1&sender_device=pc"
            className="btn-grad tiktok" >
            Tiktok
          </Link>

          <Link
            to="#"
            className="btn-grad whatsapp mazi" >
            Whatsapp
          </Link>

          <Link
            to="https://www.facebook.com/search/top?q=Hellen+Bosiberry&utm_source=chatgpt.com"
            className="btn-grad facebook  mazi " >
            Facebook
          </Link>

          <Link
            to="#"
            className="btn-grad twiter mazi" >
            X twiter
          </Link>

        </motion.section>

        <span className="moves">Block 7 Ecosystem</span>

      </div>

      </div>
    </>
  );
};

export default Home;