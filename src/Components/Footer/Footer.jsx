// import React from 'react';
import CTA from '../CTA/CTA';
import {logoLight } from '../../assets/Images';

const Footer = () => {
    return (
        <footer className='bg-black'>
            <CTA />

            <section className="footer">
                <div className="global-padding">
                    <div className="container-regular">
                        <div className="footer_content">
                            <div className="footer_header">
                                <img src={logoLight} alt="Website Logo" />
                            </div>
                            <div className="footer_body">
                                <div className="footer_info">
                                    <h2>About Us</h2>
                                    <p>We are a passionate team dedicated to providing the best services to our customers.</p>
                                </div>
                                <div className="footer_menu">
                                    <h2>Quick Links</h2>
                                    <ul>
                                        
                                    </ul>
                                </div>
                                <div className="footer_subscribe"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="copyright">
                <p>@2024 Your Company All Rights Reserved.</p>
            </div>

        </footer>
    );
};

export default Footer;