// import React from 'react';
import CTA from "../CTA/CTA";
import { logoLight, subscribeBG } from "../../assets/Images";
import "./Footer.css";

const Footer = ({ navItems }) => {
  return (
    <footer className="bg-black relative pt-48">
      <CTA />

      <section className="text-white pt-6 mb-[72px]">
        <div className="global-padding">
          <div className="container-regular">
            <div className="flex flex-col items-center">
              <div className="mb-16">
                <img src={logoLight} alt="Website Logo" />
              </div>
              <div className="flex justify-between w-full">
                <div className="max-w-[291px] flex flex-col gap-4">
                  <h2 className="text-regular lg:text-[18px] font-semibold">
                    About Us
                  </h2>
                  <p className="text-base text-white/60">
                    We are a passionate team dedicated to providing the best services to our customers.
                  </p>
                </div>
                <div className="footer_menu max-w-[291px] flex flex-col gap-4">
                  <h2>Quick Links</h2>
                  <ul className="list-[square] text-white/60 pl-6 flex flex-col gap-3">
                    {navItems.map((navItem) => (
                      <li key={navItem.id}>
                        <a href={navItem.path}>{navItem.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="footer_subscribe max-w-[384px]">
                  <div className="max-w-[291px] flex flex-col gap-4 mb-5">
                    <h2 className="text-regular lg:text-[18px] font-semibold">
                      Subscribe
                    </h2>
                    <p className="text-base text-white/60">
                      Subscribe to our newsletter for the latest updates.
                    </p>
                  </div>
                  <form
                    action="#"
                    className="flex items-center justify-center rounded-xl overflow-hidden"
                  >
                    <input
                      className="border-0 h-12 px-7 py-3 placeholder:text-regular text-bpl bg-white placeholder:text-bpl/40 focus-visible:outline-none"
                      type="email"
                      placeholder="Enter your email"
                      required
                      pattern="[^@\s]+@[^@\s]+\.[^@\s]{2,}"
                    />
                    <input
                      type="submit"
                      className="h-12 px-7 py-3 text-regular font-bold cursor-pointer text-bpl border-bone shadow-[inset_4px_4px_20px_0_rgba(19,19,19,0.15)]"
                      style={{ background: `url(${subscribeBG})` }}
                      value="Subscribe"
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="text-white py-8 border-t border-t-white/15">
        <p className="text-center text-regular text-white/60">
          @2024 Your Company All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
