import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 300;

function getFramePath(index) {
  const num = String(index + 1).padStart(4, "0");
  return `/frames/male${num}.png`;
}

export default function Agence() {
  const mainRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const main = mainRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const locoScroll = new LocomotiveScroll({ el: main, smooth: true });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(main, {
      scrollTop(value) {
        return arguments.length
          ? locoScroll.scrollTo(value, 0, 0)
          : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: main.style.transform ? "transform" : "fixed",
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();

    const images = [];
    const imageSeq = { frame: 0 };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      images.push(img);
    }

    function scaleImage(img, ctx) {
      const c = ctx.canvas;
      const hRatio = c.width / img.width;
      const vRatio = c.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const cx = (c.width - img.width * ratio) / 2;
      const cy = (c.height - img.height * ratio) / 2;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        cx,
        cy,
        img.width * ratio,
        img.height * ratio
      );
    }

    function render() {
      if (images[imageSeq.frame])
        scaleImage(images[imageSeq.frame], context);
    }

    images[0].onload = render;

   // Canvas scroll animation
gsap.to(imageSeq, {
  frame: FRAME_COUNT - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    scrub: 0.15,
    trigger: "#page canvas",
    start: "top top",
    end: "800% top", // ← 600% se 800% karo
    scroller: main,
  },
  onUpdate: render,
});

// Canvas pin
ScrollTrigger.create({
  trigger: "#page canvas",
  pin: true,
  scroller: main,
  start: "top top",
  end: "800% top", // ← yahan bhi
});

    ["#page1", "#page2", "#page3", "#page4"].forEach((sel) => {
      gsap.to(sel, {
        scrollTrigger: {
          trigger: sel,
          start: "top top",
          end: "bottom top",
          pin: true,
          scroller: main,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      locoScroll.destroy();
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

        * {
          
          box-sizing: border-box;
          font-family: 'Bebas Neue', 'Arial Narrow', sans-serif;
        }

        #loop > h1 {
          font-weight: 400;
          animation: anim 15s linear infinite;
        }

        #loop > h1 > span {
          -webkit-text-stroke: 1.2px #000;
          color: transparent;
          font-weight: 500;
        }

        @keyframes anim {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>

      <div id="nav" className="flex items-center justify-between h-[7%] w-full fixed z-[99] px-[30px]">
        <h3 className="text-[22px] tracking-[1px]">Anikate's PortFolio</h3>
        <button className="px-[20px] py-[10px] rounded-full bg-black text-white text-[14px] tracking-[1px]">
          Resume Here
        </button>
      </div>

      <div id="main" ref={mainRef} className="relative overflow-hidden">

        <div id="page" className="relative h-screen w-screen bg-[#f1f1f1]">

          <div id="loop" className="flex absolute top-[30%] h-[25%] w-full text-[100px] whitespace-nowrap overflow-hidden">
            <h1><b>FULL STACK</b> MERN <b><i>DEVELOPER</i> </b> BUILDING <span>SCALABLE</span> WEB <span><i>APPLICATIONS.</i></span></h1>
            <h1><b>FULL STACK</b> MERN <b><i>DEVELOPER</i> </b> BUILDING <span>SCALABLE</span> WEB <span><i>APPLICATIONS.</i></span></h1>
            <h1><b>FULL STACK</b> MERN <b><i>DEVELOPER</i> </b> BUILDING <span>SCALABLE</span> WEB <span><i>APPLICATIONS.</i></span></h1>
          </div>

          <h3 className="absolute top-[55%] left-[5%] text-[14px] text-[#7c7c7c] tracking-[1px]">
            FULL STACK MERN DEVELOPER BUILDING SCALABLE AND RESPONSIVE WEB
            APPLICATIONS <br /> USING MODERN TECHNOLOGIES LIKE REACT, NODE, AND
            MONGODB WITH CLEAN AND EFFICIENT CODE.
          </h3>

          <h4 className="absolute top-[62%] left-[25%] text-[14px]">
            ...SCROLL TO READ
          </h4>

          <canvas ref={canvasRef} className="relative z-[9] max-w-full max-h-full"></canvas>
        </div>

        <div id="page1" className="relative h-screen w-screen bg-[#f1f1f1]">

          <div id="right-text" className="absolute top-[30%] left-[10%]">
            <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">TECH STACK</h3>
            <h1 className="text-[50px] leading-[1.5]">
              HTML • CSS • JS<br />
              REACT • TAILWIND • SCSS<br />
              TYPESCRIPT
            </h1> 
          </div>

          <div id="left-text" className="absolute top-[50%] right-[10%] text-right">
            <h1 className="text-[50px] leading-[1.5]">
              NODE • EXPRESS<br />
              MONGODB<br />
              DOCKER • AWS <br />
              GIT • GITHUB
            </h1>
          </div>
        </div>

        <div id="page2" className="relative h-screen w-screen bg-[#f1f1f1]">

          <div id="text1" className="absolute top-[30%] left-[10%]">
            <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">CERTIFICATIONS</h3>
            <h1 className="text-[60px] leading-[1.5]">
              DELOITTE<br />
              COURSERA<br />
              GREAT LEARNING
            </h1>
          </div>

          <div id="text2" className="absolute top-[55%] right-[10%] text-right">
            <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">ACHIEVEMENTS</h3>
            <p className="text-[#7c7c7c] text-[14px] leading-[1.8] tracking-[0.5px]">
              • Built full-stack applications using React, Node.js & MongoDB <br />
              • Designed responsive UI with Tailwind, SCSS & modern JS <br />
              • Implemented REST APIs and handled real-world data flow <br />
              • Used Git & GitHub for version control and project management <br />
              • Explored Docker & AWS for deployment basics
            </p>
          </div>
        </div>

        <div id="page3" className="relative h-screen w-screen bg-[#f1f1f1]">

  <div className="absolute top-[15%] left-[10%]">
    <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">SELECTED WORKS</h3>
    <h1 className="text-[60px] leading-[1.3]">PROJECTS</h1>
  </div>

  <div className="absolute top-[35%] left-[10%] right-[10%]">

    <div className="flex justify-between items-center border-t border-black py-5">
      <h1 className="text-[40px]">AI BATTLE ARENA</h1>
      <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">GENERATIVE AI / WEB APP</h3>
    </div>

    <div className="flex justify-between items-center border-t border-black py-5">
      <h1 className="text-[40px]">NEXCHAT</h1>
      <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">AI CHATBOT / FULL STACK</h3>
    </div>

    <div className="flex justify-between items-center border-t border-black py-5">
      <h1 className="text-[40px]">SBI BANKING SYSTEM</h1>
      <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">FULL STACK / MERN</h3>
    </div>

    <div className="flex justify-between items-center border-t border-b border-black py-5">
      <h1 className="text-[40px]">ORBITAL — 3D WEB</h1>
      <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">THREE.JS / FRONTEND</h3>
    </div>

  </div>

        </div>

        <div id="page4" className="relative h-screen w-screen bg-[#f1f1f1]">

          <div id="text3" className="absolute top-[40%] right-[10%] text-right">
            <h3 className="text-[#7c7c7c] text-[14px] tracking-[1px]">CONTACT</h3>

            <h1 className="text-[70px] leading-[1.4]">
              LET'S WORK<br />
              TOGETHER
            </h1>

            <p>
              Email: anikate955@gmail.com <br />
              Phone: +91 7439241450
            </p>

            <p>
              LinkedIn: linkedin.com/in/anikatekanoo <br />
              GitHub: github.com/yourusername
            </p>
          </div>
        </div>

      </div>
    </> 
  );
}