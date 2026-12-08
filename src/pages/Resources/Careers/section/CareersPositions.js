import React from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "../../../../animations/Reveal";
import { fadeUp } from "../../../../animations/variants";
import "./CareersPositions.css";
import BookingSection from "../../../../components/BookingSection/BookingSection.js";
import { FaArrowRight } from "react-icons/fa";

const jobOpenings = [
  {
    title: "Flutter Developer",
    department: "Engineering",
    location: "Vijayawada / Hyderabad",
    experience: "2+ years",
    type: "Full-time",
    tags: [
      "Flutter",
      "Dart",
      "REST APIs",
      "Provider",
      "Bloc",
      "Riverpod",
      "GetX",
      "Git",
      "Clean Architecture",
      "Android & iOS",
    ],
  },
  {
    title: "UI/UX Designer Intern",
    department: "Design",
    location: "Vijayawada / Hyderabad",
    experience: "Freshers / Students",
    type: "Intern",
    tags: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "UI/UX Principles",
      "Responsive Design",
      "Typography & Color",
    ],
    responsibilities: [
      "Design modern and user-friendly web and mobile interfaces",
      "Create wireframes, mockups, and interactive prototypes",
      "Convert business requirements into creative design solutions",
      "Develop responsive UI layouts for different devices",
      "Maintain design consistency across projects",
      "Collaborate with frontend developers and project teams",
      "Improve user experience through thoughtful design",
    ],
  },
  {
    title: "Digital Marketing Intern",
    department: "Marketing",
    location: "Vijayawada / Hyderabad",
    experience: "Freshers / Students",
    type: "Intern",
    tags: [
      "SEO",
      "SEM",
      "Keyword Research",
      "Social Media Marketing",
      "Google Analytics",
      "Google Ads",
      "Content Creation",
    ],
    responsibilities: [
      "Assist in planning and executing digital marketing campaigns",
      "Manage social media platforms and online presence",
      "Work on SEO, SEM, and keyword research",
      "Create engaging content for social media and websites",
      "Support lead generation activities through digital marketing",
      "Monitor campaign performance and prepare reports",
      "Research competitors and identify market trends",
      "Help improve brand awareness and online engagement",
    ],
  },
  {
    title: "Business Development Executive",
    department: "Sales",
    location: "Vijayawada / Hyderabad",
    experience: "1–2 years",
    type: "Full-time",
    tags: [
      "B2B Sales",
      "CRM",
      "IT Services",
      "Enterprise Accounts",
      "Cloud Sales",
    ],
  },
  {
    title: "Frontend Intern",
    department: "Engineering",
    location: "Vijayawada / Hyderabad",
    experience: "Freshers / Students",
    type: "Intern",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Responsive Design",
      "REST APIs",
      "Git & GitHub",
    ],
    responsibilities: [
      "Develop responsive and interactive web interfaces",
      "Build user-friendly web pages using HTML, CSS, and JavaScript",
      "Convert UI/UX designs into functional web pages",
      "Integrate REST APIs with frontend applications",
      "Debug and improve website performance",
      "Collaborate with backend developers and UI/UX designers",
      "Write clean, reusable, and maintainable code",
    ],
  },
  {
    title: "Backend Intern",
    department: "Engineering",
    location: "Vijayawada / Hyderabad",
    experience: "Freshers / Students",
    type: "Intern",
    tags: [
      "Node.js",
      "Python",
      "Java",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Git & GitHub",
    ],
    responsibilities: [
      "Develop and maintain server-side application logic",
      "Build and integrate RESTful APIs",
      "Work with databases and data management",
      "Implement backend functionalities",
      "Debug issues and improve application performance",
      "Collaborate with frontend developers",
      "Write clean, reusable, and maintainable code",
      "Understand application architecture and backend workflows",
    ],
  },
];

const CareersPositions = () => {
  const navigate = useNavigate();

  const handleApply = (job) => {
    navigate("/applying", { state: { job } });
  };

  return (
    <>
      <section className="career-openings-section py-5">
        <div className="container">
          {/* Header */}
          <Reveal variant={fadeUp} delay={0.1}>
            <div className="row mb-4">
              <div className="col-12">
                <span className="career-subtitle">OPEN POSITIONS</span>

                <h2 className="career-title mt-2">Current openings.</h2>

                <p className="career-header-desc mt-2">
                  Don't see a perfect fit? Email us at{" "}
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=careers@digispheretech.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="career-email-link"
                  >
                    careers@digispheretech.in
                  </a>{" "}
                  - we hire for talent, not just vacancies.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Job Cards */}
          <div className="row g-3">
            {jobOpenings.map((job, index) => (
              <div key={index} className="col-12">
                <motion.div
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? -20 : 20,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.15 * index,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.2 },
                  }}
                  className="career-job-card p-4"
                >
                  <div className="row align-items-center g-3">
                    {/* Left Details */}
                    <div className="col-lg-9 col-md-8">
                      <h3 className="career-job-title mb-2">{job.title}</h3>

                      {/* Metadata */}
                      <div className="career-job-meta d-flex flex-wrap gap-3 mb-3">
                        <span className="career-meta-item">
                          <Briefcase size={15} className="career-meta-icon" />
                          {job.department}
                        </span>

                        <span className="career-meta-item">
                          <MapPin size={15} className="career-meta-icon" />
                          {job.location}
                        </span>

                        <span className="career-meta-item">
                          <Clock size={15} className="career-meta-icon" />
                          {job.experience}
                        </span>

                        <span className="career-job-type-badge">
                          {job.type}
                        </span>
                      </div>

                      {/* Skills Tags */}
                      <div className="career-tags-wrapper d-flex flex-wrap gap-2">
                        {job.tags.map((tag, tagIndex) => (
                          <span key={tagIndex} className="career-tag-badge">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Apply Button */}
                    <div className="col-lg-3 col-md-4 text-md-end text-start">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="career-apply-btn"
                        onClick={() => handleApply(job)}
                      >
                        Apply Now <FaArrowRight size={14} className="ms-1" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Call to Action */}
      <BookingSection
        title="Don't see your role listed?"
        description="We're always looking for exceptional people. Send your portfolio and a note about how you'd contribute - we read every email."
        buttonText="Send Open Application"
        buttonLink="/contact"
      />
    </>
  );
};

export default CareersPositions;