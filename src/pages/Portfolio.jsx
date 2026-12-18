import React, {useEffect, useState} from 'react'
import {useLineNumber} from "../context/LineNumberContext";
import {useWindowMenu} from "../context/WindowMenuContext";
import WorkCard from "../components/WorkCard";
import SkillCard from "../components/SkillCard";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import deanWinter from "../img/2021_winter_dean_gpa.png";
import deanSpring from "../img/2022_spring_dean.png";
import deanFall from "../img/2022_fall_dean.png";
import deanSpring23 from "../img/2023_spring_dean.png";

// Main portfolio site that publishes /portfolio.json.
const PORTFOLIO_BASE = (import.meta.env.VITE_PORTFOLIO_BASE_URL || 'https://www.jpalmeri.dev').replace(/\/+$/, '');

const withAbsoluteImage = (entry) => ({ ...entry, img_url: new URL(entry.img_url, `${PORTFOLIO_BASE}/`).href });

const WorkGrid = ({ entries }) => (
    <div className="masonry-container masonry-responsive p-2">
        {entries.map((da, index) =>
            <WorkCard key={index} name={da.title} desc={da.desc} url={da.url !== "#" ? da.url : ""} img={da.img_url} />
        )}
    </div>
)

const Portfolio = () => {
    const { setLineNumber } = useLineNumber();
    const { setCurrentPage } = useWindowMenu();
    const [data, setData] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        setLineNumber("151");
        setCurrentPage("Portfolio.jsx")
    }, [setLineNumber, setCurrentPage]);

    useEffect(() => {
        const controller = new AbortController();
        fetch(`${PORTFOLIO_BASE}/portfolio.json`, { signal: controller.signal })
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((json) => setData({
                freelance: json.freelance.map(withAbsoluteImage),
                school: json.school.map(withAbsoluteImage),
                skills: json.skills,
            }))
            .catch((err) => { if (err.name !== 'AbortError') setFailed(true); });
        return () => controller.abort();
    }, []);

    if (failed) {
        return (
            <div className='flex justify-center text-white text-lg p-8'>
                <a href={`${PORTFOLIO_BASE}/portfolio`} target="_blank" rel="noreferrer" className='text-purple-300 hover:underline'>View my portfolio</a>
            </div>
        )
    }

    if (!data) {
        return (
            <div className='flex justify-center text-zinc-400 p-8' title='Loading portfolio'>
                <FontAwesomeIcon icon={faSpinner} spin size="2x" />
            </div>
        )
    }

      return (
        <div className='flex flex-row gap-5 text-white text-sm p-4'>
            <div>
                <section className="p-4 text-white rounded-none sm:rounded-md">
                    <div className="flex items-center justify-center content-center">
                        <div>
                            <h1 className="text-4xl">Freelance Work & Volunteer</h1>
                        </div>
                        <div className="flex-grow"></div>
                    </div>
                    <hr/>
                    <WorkGrid entries={data.freelance} />

                    <div className="flex items-center justify-center content-center">
                        <div>
                            <h1 className="text-4xl">School Projects & More</h1>
                        </div>
                        <div className="flex-grow"></div>
                    </div>
                    <hr/>
                    <div>
                        <div className='p-12 flex flex-col sm:flex-row items-center sm:justify-between gap-4 mx-auto'>
                            <a title="Deans List 2021 Winter" href="https://www.credly.com/badges/dd9160b7-a2e8-4dad-94c3-4048b83e09eb/public_url" target="_blank">
                                <span className="sr-only">Bellevue University Deans List 2021 Winter 4.0 GPA</span>
                                <img alt="Bellevue University Deans List 2021 Winter 4.0 GPA" src={deanWinter} className="border border-black shadow-2xl rounded-full" />
                            </a>
                            <a title="Deans List 2022 Spring" href="https://www.credly.com/badges/205e5234-b0ac-44f8-8a70-31ddf4411ed2/public_url" target="_blank">
                                <span className="sr-only">Bellevue University Deans List 2022 Spring 4.0 GPA</span>
                                <img alt="Bellevue University Deans List 2022 Spring 4.0 GPA" src={deanSpring} className="border border-black shadow-2xl rounded-full" />
                            </a>
                            <a title="Deans List 2022 Fall" href="https://www.credly.com/badges/fcbfd71f-b620-45e7-a345-4eec9d45581f/public_url" target="_blank">
                                <span className="sr-only">Bellevue University Deans List 2022 Fall 4.0 GPA</span>
                                <img alt="Bellevue University Deans List 2022 Fall 4.0 GPA" src={deanFall} className="border border-black shadow-2xl rounded-full" />
                            </a>
                            <a title="Deans List 2023 Spring" href="https://www.credly.com/badges/d09cd9f3-38eb-46f9-93db-eec7c5b2a888/public_url" target="_blank">
                                <span className="sr-only">Bellevue University Deans List 2023 Spring 4.0 GPA</span>
                                <img alt="Bellevue University Deans List 2022 Fall 4.0 GPA" src={deanSpring23} className="border border-black shadow-2xl rounded-full" />
                            </a>
                        </div>
                    </div>
                    <WorkGrid entries={data.school} />
                </section>

                <section className="p-4 text-white rounded-none sm:rounded-md">
                    <div className="flex items-center justify-center content-center">
                        <div>
                            <h1 className="text-4xl">Programming</h1>
                        </div>
                        <div className="flex-grow"></div>
                    </div>
                    <hr/>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-5">
                        {(data.skills['Programming Languages'] || []).map((da, index) =>
                            da.type === "Web" ? (<SkillCard bg="bg-red-500 code" name={da.name} key={index} icon={da.icon}></SkillCard>)
                                : (<SkillCard bg="bg-blue-500 code" name={da.name} key={index} icon={da.icon}></SkillCard>)
                        )}
                    </div>

                    <div className="flex items-center justify-center content-center">
                        <div>
                            <h1 className="text-4xl">Graphic Design/Video Editing</h1>
                        </div>
                        <div className="flex-grow"></div>
                    </div>
                    <hr/>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-5">
                        {(data.skills['Graphic Design/Video Editing'] || []).map((da, index) => {
                            return (<SkillCard bg="bg-yellow-500 vp" name={da.name} key={index} icon={da.icon}></SkillCard>)
                        })}
                    </div>
                </section>
            </div>
        </div>
      )
}

export default Portfolio
