import React from 'react';

import Main from '../layouts/Main';

import Education from '../components/Resume/Education';
import Experience from '../components/Resume/Experience';
import Skills from '../components/Resume/Skills';
import Courses from '../components/Resume/Courses';
import Patents from '../components/Resume/Patents';

import courses from '../data/resume/courses';
import degrees from '../data/resume/degrees';
import patents from '../data/resume/patents';
import work from '../data/resume/work';
import { skills, categories } from '../data/resume/skills';

// NOTE: sections are displayed in order defined.
const sections = {
  Experience: () => <Experience data={work} />,
  'Patents & IP': () => <Patents data={patents} />,
  Skills: () => <Skills skills={skills} categories={categories} />,
  Certifications: () => <Courses data={courses} />,
  Education: () => <Education data={degrees} />,
};

// Anchor id for a section name, e.g. 'Patents & IP' -> 'patents-ip'.
const sectionId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const Resume = () => (
  <Main
    title="Resume"
    description="Dhiraj Bhatt's Resume."
  >
    <article className="post" id="resume">
      <header>
        <div className="title">
          <div className="link-container">
            {Object.keys(sections).map((sec) => (
              <h4 key={sec}>
                <a href={`#${sectionId(sec)}`}>{sec}</a>
              </h4>
            ))}
          </div>
        </div>
      </header>
      {Object.entries(sections).map(([name, Section]) => (
        <Section key={name} />
      ))}
    </article>
  </Main>
);

export default Resume;
