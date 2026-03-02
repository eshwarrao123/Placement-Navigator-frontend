import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
    RiArrowRightLine,
    RiGraduationCapLine,
    RiBuilding3Line,
    RiUserStarLine,
    RiBarChartBoxLine,
    RiRobot2Line,
    RiMagicLine,
    RiCheckLine,
    RiDoubleQuotesL,
    RiMailSendLine,
    RiPhoneLine,
    RiMapPin2Line,
    RiTwitterXLine,
    RiLinkedinFill,
    RiGithubFill
} from 'react-icons/ri';
import './HomePage.css';

export default function HomePage() {
    return (
        <div className="home-page">
            <Navbar />

            {/* ── Hero Section ── */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="hero-badge badge badge-primary">
                            <span className="badge-dot pulse"></span>
                            Placement Navigator 2.0 is Live
                        </div>

                        <h1 className="hero-heading">
                            Streamline campus placements from <span className="text-gradient">start to hired.</span>
                        </h1>

                        <p className="hero-subtext">
                            The all-in-one SaaS platform bridging the gap between students, universities, and top-tier companies. Smart, automated, and built for scale.
                        </p>

                        <div className="hero-actions">
                            <Link to="/register" className="btn btn-primary btn-lg hero-btn">
                                Get Started Free <RiArrowRightLine className="ml-2" />
                            </Link>
                            <Link to="#features" className="btn btn-secondary btn-lg hero-btn">
                                Explore Features
                            </Link>
                        </div>

                        <div className="hero-social-proof">
                            <div className="avatars-group">
                                <img src="https://i.pravatar.cc/100?img=33" alt="User 1" />
                                <img src="https://i.pravatar.cc/100?img=47" alt="User 2" />
                                <img src="https://i.pravatar.cc/100?img=12" alt="User 3" />
                                <img src="https://i.pravatar.cc/100?img=5" alt="User 4" />
                            </div>
                            <div className="social-proof-text">
                                <div className="stars">⭐⭐⭐⭐⭐</div>
                                <p>Trusted by <strong>50+ Universities</strong></p>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-mockup-wrapper">
                            <div className="hero-mockup window-controls">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                            </div>
                            <div className="hero-mockup-body">
                                {/* Abstract Dashboard UI Representation */}
                                <div className="mockup-sidebar">
                                    <div className="mockup-logo"></div>
                                    <div className="mockup-menu-item active"></div>
                                    <div className="mockup-menu-item"></div>
                                    <div className="mockup-menu-item"></div>
                                </div>
                                <div className="mockup-main">
                                    <div className="mockup-header">
                                        <div className="mockup-search"></div>
                                        <div className="mockup-avatar"></div>
                                    </div>
                                    <div className="mockup-cards">
                                        <div className="mockup-card line-chart">
                                            <div className="chart-line"></div>
                                        </div>
                                        <div className="mockup-card bar-chart">
                                            <div className="bar b1"></div>
                                            <div className="bar b2"></div>
                                            <div className="bar b3"></div>
                                            <div className="bar b4"></div>
                                        </div>
                                    </div>
                                    <div className="mockup-table">
                                        <div className="table-row head"></div>
                                        <div className="table-row"></div>
                                        <div className="table-row"></div>
                                        <div className="table-row"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Floating decorative elements */}
                            <div className="floating-card offer-card">
                                <div className="flex-center icon"><RiBuilding3Line /></div>
                                <div>
                                    <h4>New Offer!</h4>
                                    <p>TechCorp Inc. (₹12 LPA)</p>
                                </div>
                            </div>
                            <div className="floating-card score-card">
                                <div>
                                    <h4>AI Match Score</h4>
                                    <p className="text-primary font-bold">98% Fit</p>
                                </div>
                                <div className="circle-progress"></div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Background Blobs for specific SaaS look */}
                <div className="hero-blob blob-1"></div>
                <div className="hero-blob blob-2"></div>
            </section>

            {/* ── Statistics Section ── */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3 className="stat-number">250K+</h3>
                            <p className="stat-label">Students Placed</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">1,200+</h3>
                            <p className="stat-label">Hiring Partners</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">95%</h3>
                            <p className="stat-label">Placement Rate</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">₹35 LPA</h3>
                            <p className="stat-label">Highest Package</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Features Section ── */}
            <section id="features" className="features-section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tagline">POWERFUL MODULES</span>
                        <h2 className="section-title">Everything you need to succeed</h2>
                        <p className="section-subtitle">
                            Purpose-built tools for every stakeholder in the placement journey. No more spreadsheets.
                        </p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-box">
                            <div className="feature-icon-wrapper student">
                                <RiGraduationCapLine />
                            </div>
                            <h3>Student Portal</h3>
                            <p>Build stunning AI-ranked resumes, practice with mock tests, track applications, and receive real-time updates.</p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon-wrapper recruiter">
                                <RiBuilding3Line />
                            </div>
                            <h3>Recruiter Dashboard</h3>
                            <p>Post jobs, access our smart-matched talent pool, schedule interviews, and roll out offers effortlessly.</p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon-wrapper coordinator">
                                <RiUserStarLine />
                            </div>
                            <h3>Coordinator Hub</h3>
                            <p>Verify profiles, manage drives, approve recruiter connects, and oversee the entire placement pipeline.</p>
                        </div>

                        <div className="feature-box">
                            <div className="feature-icon-wrapper admin">
                                <RiBarChartBoxLine />
                            </div>
                            <h3>Admin Analytics</h3>
                            <p>Global oversight with real-time KPI tracking, demographic reports, placement funnels, and success metrics.</p>
                        </div>

                        <div className="feature-box ai-feature">
                            <div className="feature-icon-wrapper ai">
                                <RiRobot2Line />
                            </div>
                            <h3>AI Resume Ranking</h3>
                            <p>Our proprietary NLP engine parses and scores applicant resumes against job descriptions instantly.</p>
                        </div>

                        <div className="feature-box ai-feature">
                            <div className="feature-icon-wrapper smart">
                                <RiMagicLine />
                            </div>
                            <h3>Smart Job Matching</h3>
                            <p>Algorithmic recommendations pairing the right students with the right companies, maximizing conversions.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── How It Works Section ── */}
            <section className="how-it-works-section config-bg">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tagline">SIMPLE PROCESS</span>
                        <h2 className="section-title">How it works</h2>
                        <p className="section-subtitle">
                            Three steps to transform your campus hiring experience.
                        </p>
                    </div>

                    <div className="steps-container">
                        <div className="step-card">
                            <div className="step-number">01</div>
                            <h3 className="step-title">Onboard & Profile Setup</h3>
                            <p className="step-desc">Students build rich profiles and resumes. Coordinators verify credentials seamlessly.</p>
                        </div>
                        <div className="step-connector">
                            <div className="connector-line"></div>
                        </div>
                        <div className="step-card">
                            <div className="step-number">02</div>
                            <h3 className="step-title">Match & Apply</h3>
                            <p className="step-desc">Recruiters post drives. Algorithms match candidates. Students apply with one click.</p>
                        </div>
                        <div className="step-connector">
                            <div className="connector-line"></div>
                        </div>
                        <div className="step-card">
                            <div className="step-number">03</div>
                            <h3 className="step-title">Interview & Hire</h3>
                            <p className="step-desc">Automated scheduling, feedback loops, and digital offer letter rollouts.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Testimonials Section ── */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="section-header text-center">
                        <span className="section-tagline">SUCCESS STORIES</span>
                        <h2 className="section-title">Loved by campuses and companies</h2>
                    </div>

                    <div className="testimonials-grid">
                        <div className="testimonial-card">
                            <RiDoubleQuotesL className="quote-icon" />
                            <p className="testimonial-text">
                                "Placement Navigator reduced our administrative workload by 80%. The real-time analytics let us track exactly where our students stand."
                            </p>
                            <div className="testimonial-author">
                                <img src="https://i.pravatar.cc/100?img=68" alt="Dr. Sharma" />
                                <div>
                                    <h4>Dr. A. Sharma</h4>
                                    <span>Placement Director, Tech Institute</span>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <RiDoubleQuotesL className="quote-icon" />
                            <p className="testimonial-text">
                                "The Smart Job Matching and AI Resume Ranking helped us filter top candidates instantly. We finalized our hiring in record time."
                            </p>
                            <div className="testimonial-author">
                                <img src="https://i.pravatar.cc/100?img=11" alt="Sarah J" />
                                <div>
                                    <h4>Sarah Jenkins</h4>
                                    <span>VP HR, GlobalTech Solutions</span>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <RiDoubleQuotesL className="quote-icon" />
                            <p className="testimonial-text">
                                "Its so easy to use. I could practice coding, track all my drive statuses, and finally got my dream offer through this portal!"
                            </p>
                            <div className="testimonial-author">
                                <img src="https://i.pravatar.cc/100?img=33" alt="Rahul M" />
                                <div>
                                    <h4>Rahul Mehta</h4>
                                    <span>Placed at InnovateSoft</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ── Footer ── */}
            <footer className="professional-footer">
                <div className="container">
                    <div className="footer-top">
                        <div className="footer-brand">
                            <Link to="/" className="footer-logo">
                                <RiGraduationCapLine className="footer-logo-icon" />
                                <span>Placement Navigator</span>
                            </Link>
                            <p className="footer-brand-desc">
                                Empowering educational institutions and leading enterprises to connect seamlessly through technology.
                            </p>
                            <div className="footer-socials">
                                <a href="#twitter" aria-label="Twitter"><RiTwitterXLine /></a>
                                <a href="#linkedin" aria-label="LinkedIn"><RiLinkedinFill /></a>
                                <a href="#github" aria-label="GitHub"><RiGithubFill /></a>
                            </div>
                        </div>

                        <div className="footer-links-group">
                            <h4>Product</h4>
                            <ul>
                                <li><Link to="#features">Features</Link></li>
                                <li><Link to="#pricing">Pricing</Link></li>
                                <li><Link to="#changelog">Changelog</Link></li>
                                <li><Link to="#documentation">Documentation</Link></li>
                            </ul>
                        </div>

                        <div className="footer-links-group">
                            <h4>Company</h4>
                            <ul>
                                <li><Link to="#about">About Us</Link></li>
                                <li><Link to="#careers">Careers</Link></li>
                                <li><Link to="#blog">Blog</Link></li>
                                <li><Link to="#contact">Contact</Link></li>
                            </ul>
                        </div>

                        <div className="footer-contact">
                            <h4>Get in Touch</h4>
                            <ul className="contact-info">
                                <li><RiMapPin2Line /> 123 Tech Park, Silicon Valley, CA 94025</li>
                                <li><RiMailSendLine /> hello@placementnavigator.com</li>
                                <li><RiPhoneLine /> +1 (800) 123-4567</li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} Placement Navigator. All rights reserved.</p>
                        <div className="footer-legal">
                            <Link to="#privacy">Privacy Policy</Link>
                            <Link to="#terms">Terms of Service</Link>
                            <Link to="#cookies">Cookie Policy</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
