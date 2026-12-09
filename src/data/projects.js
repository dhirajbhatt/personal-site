const data = [
  {
    title: 'KOKO Systems Platform',
    subtitle: 'A production platform where hardware, logistics, software, data, and AI came together',
    link: 'https://kokonetworks.com',
    image: '/images/projects/koko.jpg',
    date: '2026',
    desc:
      'KOKO was a team effort, and I am proud of what we built as a unified platform fabric for the business. Shaped from first principles, it blended field hardware, IoT telemetry, operations tooling, payments, logistics workflows, and data products into one reliable system. The platform ran 11 microservices with Postgres as the primary database and an event-driven architecture for operational workflows, supporting 14 production applications across Android apps, operator tools, internal dashboards, and partner integrations. We built a KOKO UI library on top of Vuetify to keep frontends consistent and faster to ship, alongside an IoT stack that gave NOC and field operations live visibility into device fleets, sensors, and network health. We treated quality, PII compliance, and cloud unit economics as first-class outcomes, keeping the system steady under real-world constraints.',
  },
  {
    title: 'B2C Platform',
    subtitle: 'A community project to help farmers access expert guidance and timely information',
    link: 'https://github.com/dhirajbhatt/B2C-Platform',
    image: '/images/projects/farmers.jpg',
    date: '2021',
    desc:
      'This was a community giving effort I led while at Rocket Software. We partnered with the Baba Amte Foundation to build a self-hosted platform aimed at improving access to practical agricultural knowledge. Farmers often do not get timely updates on science, weather context, government schemes, or trusted guidance. Working with and mentoring three interns from Cummins College, we built a system that helped farmers discover relevant updates and connect directly with agriculture experts and professors across Indian universities via chat, calling, and crop photo sharing, designed to be usable, maintainable, and easy for the foundation to run long term.',
  },
  {
    title: 'Log Parser',
    subtitle: 'A fast way to find patterns across large log sets that later became a product offering',
    link: 'https://github.com/dhirajbhatt/Log-Parser',
    image: '/images/projects/logs.jpg',
    date: '2018',
    desc:
      'While working on a large-scale network monitoring system, troubleshooting often meant searching for one signal across a massive volume of logs spread across many folders and owners. Different components logged differently, which made consistent diagnosis slow and frustrating. I built this log parser to run regex-based searches across large directory trees and return matches quickly and cleanly. It reduced time to identify patterns during incidents and escalations, and later evolved into a formal product offering because the need was consistent and high impact.',
  },
];

export default data;
