import { useParams, Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import profilesData from "../profilesData";
import { TiArrowLeft } from "react-icons/ti";
import { GoDotFill } from "react-icons/go";
import { FaShare } from "react-icons/fa";
import { BsFillBriefcaseFill } from "react-icons/bs";
import { FaGraduationCap } from "react-icons/fa";
import { IoLanguage } from "react-icons/io5";
import { FaTools } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { GrProjects } from "react-icons/gr";

import "./dev.css";

export default function DeveloperDetails() {
    const { devId } = useParams();

    let dev = profilesData.find((dev) => dev.id === Number(devId));

    return (
        <>
        <Header />
        <main className="dev-container container">
            <p className="nav-dev">
                <TiArrowLeft /> <Link to="/">Developers</Link> / {dev.name}
            </p>
            <section className="dev-header">
                <div className="dev-img">
                    <img src={dev.imgUrl} />
                </div>
                <div className="dev-title">
                    <div>
                        <p className="p1">
                            {dev.name} <span className="id">{dev.id}</span>
                            {dev.isActive && (
                            <span className="active">
                                <GoDotFill /> Active
                            </span>
                            )}
                        </p>
                        <p className="p2">{dev.title}</p>
                    </div>
                    <p className="dev-description">{dev.description}</p>
                </div>
            </section>
            <section className="dev-skills">
                {dev.skills.map((skill) => (
                    <p key={skill.sk}>{skill.sk}</p>
                ))}
            </section>
            <section className="dev-industries">
                <p>
                    Industries: <span>{dev.industries.join(" , ")}</span>
                </p>
            </section>
            <section className="share-dev">
                <p>
                    <FaShare /> Share
                </p>
                <p>Hire Fifadra J</p>
                <p>Download PDF</p>
            </section>
            <section className="dev-detailses">
                <div className="dev-detail">
                    <p className="p1">
                        <FaRegCalendarAlt /> Availability
                    </p>
                    <p className="p2">{dev.availability}</p>
                </div>
                <div className="dev-detail">
                    <p className="p1">
                    <FaRegClock /> Total experience
                    </p>
                    <p className="p2">{dev.exYears} Years</p>
                </div>
                <div className="dev-detail skill">
                    <p className="p1">
                        <FaTools /> Technical skills
                    </p>
                    <div className="p2">
                    {dev.skills.map((skill) => (
                        <div key={skill.sk}>
                            <p>{skill.sk}</p>
                            <p>{skill.ex} Years</p>
                        </div>
                    ))}
                </div>
                </div>
                <div className="dev-detail">
                    <p className="p1">
                        <GrProjects /> Projects
                    </p>
                    <div className="p2">
                    {dev.projects.map((project, index) => (
                        <div key={index}>
                            <p className="project-name">{project.name}</p>
                            <p className="project-description">{project.description}</p>
                        </div>
                    ))}
                </div>
                </div>
                <div className="dev-detail">
                    <p className="p1">
                        <BsFillBriefcaseFill /> Work history
                    </p>
                    <div className="p2">
                    {dev.workHistory.map((work) => (
                        <div key={work.position}>
                            <p className="work-position">
                                {work.position} | {work.period}
                            </p>
                            <p className="work-description">{work.description}</p>
                        </div>
                    ))}
                    </div>
                </div>
                <div className="dev-detail">
                    <p className="p1">
                        <FaGraduationCap /> Education
                    </p>
                    <div className="p2">
                        <p className="education-degree">{dev.education.degree}</p>
                        <p className="education-institution">
                            {dev.education.institution}
                        </p>
                        <p className="education-year">{dev.education.year}</p>
                    </div>
                </div>
                <div className="dev-detail">
                    <p className="p1">
                        <IoLanguage /> Language
                    </p>
                    <p className="p2">{dev.language}</p>
                </div>
            </section>
            <section className="share-dev">
                <p>
                    <FaShare /> Share
                </p>
                <p>Hire Fifadra J</p>
                <p>Download PDF</p>
            </section>
            <section className="bottom-hiring">
                <div>
                    <h2>Hire software developers today</h2>
                    <button>Connect with us</button>
                </div>
                <div>
                    <h2>Join the developer network</h2>
                    <button>Join AugmntX</button>
                </div>
            </section>
        </main>
        <Footer />
        </>
    );
}