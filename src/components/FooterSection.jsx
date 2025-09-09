import React from 'react';
import Logo from "../assets/images/Logo.png"

function FooterLink({ children }) {
  return (
    <li className="text-gray-300 hover:text-white cursor-pointer text-sm leading-7">
      {children}
    </li>
  );
}

export default function FooterSection() {
  return (
    <footer className="bg-[#0A0F1A] text-white pt-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="bg-[#0C1424] rounded-t-3xl p-6 flex items-center justify-between">
          <h3 className="text-2xl md:text-3xl font-semibold max-w-xl">
            Let’s discuss and bring your vision to life.
          </h3>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-5 py-2 rounded-full">
            Let’s Talk
          </button>
        </div>

        <div className="bg-[#0C1424] rounded-b-3xl px-6 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8">
            <div>
              <div className="flex items-center gap-2">
                <img src={Logo} alt="Agenone" className="h-7" />
                <span className="sr-only">Agenone</span>
              </div>
              <p className="mt-4 text-gray-300 text-sm max-w-xs">
                We’re a team of experienced designers, developers, and marketers, passionate about delivering exceptional digital solutions.
              </p>
              <p className="mt-4 text-gray-300 text-sm">hello@agenone.com</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Menu</h4>
              <ul>
                <FooterLink>Home</FooterLink>
                <FooterLink>Services</FooterLink>
                <FooterLink>About Us</FooterLink>
                <FooterLink>Project</FooterLink>
                <FooterLink>Contact</FooterLink>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul>
                <FooterLink>FAQ</FooterLink>
                <FooterLink>Privacy Policy</FooterLink>
                <FooterLink>Terms of Service</FooterLink>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Social Media</h4>
              <ul>
                <FooterLink>LinkedIn</FooterLink>
                <FooterLink>Twitter</FooterLink>
                <FooterLink>Instagram</FooterLink>
                <FooterLink>Dribbble</FooterLink>
                <FooterLink>Behance</FooterLink>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-6 pb-10 text-center text-gray-400 text-sm">
            Copyright © 2023 by Agenone. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}



