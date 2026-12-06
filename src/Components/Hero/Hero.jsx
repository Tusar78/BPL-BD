import { heroIcon, heroImg } from "../../assets/Images";
import "./Hero.css";

const Hero = () => {
  return (
    <>
      <section className="section-hero pt-6">
        <div className="global-padding">
          <div className="container-regular">
            <div className="hero_content relative rounded-3xl overflow-hidden p-10 lg:p-16 flex justify-center">
              <div className="relative z-10 text-white flex flex-col items-center text-center gap-6">
                <img
                  className="w-[248px] h-[200px]"
                  src={heroIcon}
                  alt="Hero Icon"
                />
                <div className="flex flex-col gap-4">
                  <h1 className="text-h1 font-bold font-sora">
                    Assemble Your Ultimate Dream 11 Cricket Team
                  </h1>
                  <span className="text-h4 font-inter text-white/70">
                    Beyond Boundaries Beyond Limits
                  </span>
                </div>
                <a
                  href="/"
                  className="inline-block rounded-2xl ring-2 ring-bplSec ring-offset-8 ring-offset-bpl mt-2"
                >
                  <span className="block rounded-xl bg-bplSec px-5 py-[14px] font-bold font-sora text-bpl">
                    Claim Free Credit
                  </span>
                </a>
              </div>

              <img
                className="absolute left-0 top-0 w-full h-full"
                src={heroImg}
                alt="Hero BG"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
