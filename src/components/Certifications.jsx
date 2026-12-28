import { useState } from "react";

function Certifications() {
    const certifications = [
        {
            date: "December 2026",
            title: "Google IT Support Professional Certificate",
            issuer: "Google",
            description:
                "Completed professional training covering technical support, computer networking, operating systems, system administration, and IT security.",
            skills: [
                "Technical Support",
                "Networking",
                "Linux",
                "System Administration",
                "IT Security",
            ],
            image: "https://coursera-certificate-images.s3.amazonaws.com/KALHHNA5VI2T",
            link: "https://www.coursera.org/account/accomplishments/specialization/KALHHNA5VI2T",
        },
        {
            date: "August 2025",
            title: "Meta Front-End Developer Professional Certificate",
            issuer: "Meta",
            description:
                "Completed professional training in front-end development, focusing on building responsive and interactive web applications using modern web technologies.",
            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "React",
                "Front-End Development",
            ],
            image: "https://coursera-certificate-images.s3.amazonaws.com/EBG8MMJTB57T",
            link: "https://www.coursera.org/account/accomplishments/specialization/EBG8MMJTB57T",
        },
        {
            date: "August 2025",
            title: "Python for Everybody Specialization",
            issuer: "University of Michigan",
            description:
                "Completed training in Python programming, data structures, web data access, databases, and problem-solving through practical programming exercises.",
            skills: [
                "Python",
                "Data Structures",
                "Web Data",
                "Databases",
                "Programming",
            ],
            image: "https://coursera-certificate-images.s3.amazonaws.com/Y98QWD4I9EHA",
            link: "https://www.coursera.org/account/accomplishments/specialization/Y98QWD4I9EHA",
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextCertifications = () => {
        if (currentIndex < certifications.length - 2) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const previousCertifications = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    return (
        <section id="certifications">
            <div className="container certifications-container">
                <div className="certifications-header">
                    <span className="section-label">
                        PROFESSIONAL DEVELOPMENT
                    </span>

                    <h2>Certifications</h2>

                    <p>
                        Professional certifications and specializations
                        demonstrating my commitment to continuous learning
                        and technical development.
                    </p>
                </div>

                <div className="certifications-carousel">
                    <button
                        className="carousel-button carousel-prev"
                        onClick={previousCertifications}
                        disabled={currentIndex === 0}
                        aria-label="Previous certifications"
                    >
                        &#8592;
                    </button>

                    <div className="certifications-viewport">
                        <div
                            className="certifications-grid"
                            style={{
                                "--current-index": currentIndex,
                            }}
                        >
                            {certifications.map((certification, index) => (
                                <article
                                    className="certification-card"
                                    key={certification.title}
                                >
                                    <div className="project-top">
                                        <span className="project-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="project-date">
                                            {certification.date}
                                        </span>
                                    </div>

                                    <div className="project-content">
                                        <img
                                            src={certification.image}
                                            alt={`${certification.title} certificate`}
                                            className="certificate-image"
                                        />

                                        <h3>{certification.title}</h3>

                                        <p className="project-role">
                                            {certification.issuer}
                                        </p>

                                        <p className="project-description">
                                            {certification.description}
                                        </p>

                                        <div className="project-technologies">
                                            {certification.skills.map((skill) => (
                                                <span
                                                    className="technology-tag"
                                                    key={skill}
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>

                                        <a
                                            href={certification.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="certificate-link"
                                        >
                                            View Certificate ↗
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <button
                        className="carousel-button carousel-next"
                        onClick={nextCertifications}
                        disabled={currentIndex >= certifications.length - 2}
                        aria-label="Next certifications"
                    >
                        &#8594;
                    </button>
                </div>

                <div className="carousel-indicators">
                    {Array.from({
                        length: certifications.length - 1,
                    }).map((_, index) => (
                        <button
                            key={index}
                            className={`carousel-dot ${
                                currentIndex === index ? "active" : ""
                            }`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`Show certifications ${index + 1} and ${index + 2}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Certifications;
