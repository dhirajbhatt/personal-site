import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

const work = [
  {
    title: 'Product & platform direction.',
    text: 'I work from first principles to shape product roadmaps, design shared platforms, and build lasting intellectual property that supports a business as it grows.',
  },
  {
    title: 'Agentic AI in engineering.',
    text: 'I help teams move beyond basic AI code assistants toward agent-supported workflows, improving how features are designed, built, tested, and shipped while keeping quality and human judgement at the centre.',
  },
  {
    title: 'Building Technology Excellence Centres.',
    text: 'I build and scale global engineering centres from the ground up, focusing on strong local leadership, clear ownership, and sustainable site economics.',
  },
  {
    title: 'Investors, boards & M&A.',
    text: 'I represent technology in investor raises and board discussions, and help evaluate acquisitions for the real strength of their architecture, teams, and IP.',
  },
  {
    title: 'Commercial partnerships & BD.',
    text: 'I participate directly in commercial conversations, enterprise evaluations, and partnerships where technology is central to customer trust.',
  },
];

const Index = () => (
  <Main description="Dhiraj Bhatt. Technology leader and founder of Alakhy. I work with founders, teams, and investors to build thoughtful platforms, AI-native engineering organisations, and Technology Excellence Centres from the ground up.">
    <article className="post" id="index">
      <header>
        <div className="title">
          <h2>
            <Link to="/">Dhiraj Bhatt</Link>
          </h2>
          <p>#84keysandlife.</p>
        </div>
      </header>

      <section>
        <p>
          I set the direction of a business&apos;s technology: its
          architecture, its roadmap, and the organisation that delivers it.
        </p>
        <p>
          Over two decades, my work has grown from systems engineering and
          cybersecurity into broader business leadership. I try to approach
          problems from first principles, bringing product, commercial
          conversations, capital allocation, and engineering together so that
          technology serves the business cleanly.
        </p>
        <p>
          Today, much of my work centres on helping teams adopt agentic AI in
          how they build software, designing platforms that scale without
          unnecessary complexity, and building Technology Excellence Centres
          from the ground up.
        </p>
        <p>
          I value clarity, sound judgement, and calm execution, and I enjoy
          work where thoughtful engineering makes a meaningful difference to
          how a business grows.
        </p>

        <h3>What I do</h3>
        {work.map((item) => (
          <p key={item.title}>
            {item.title} {item.text}
          </p>
        ))}

        <p>
          Founder of <a href="https://alakhy.com">Alakhy</a>.
        </p>
        <p>
          <Link to="/resume">Resume</Link> · <Link to="/about">About</Link> ·{' '}
          <a href="mailto:dhirajbhatt@live.com">dhirajbhatt@live.com</a>
        </p>
      </section>
    </article>
  </Main>
);

export default Index;
