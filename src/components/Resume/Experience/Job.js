import React from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';
import Markdown from 'markdown-to-jsx';

const Job = ({
  data: {
    name, position, url, startDate, endDate, current, summary, highlights,
  },
}) => (
  <article className="jobs-container">
    <header>
      <h4>
        <a href={url}>{name}</a> - {position}
      </h4>
      <p className="daterange">
        {startDate ? dayjs(startDate).format('MMMM YYYY') : null}
        {startDate && (endDate || current) ? ' - ' : null}
        {endDate ? dayjs(endDate).format('MMMM YYYY') : null}
        {!endDate && current ? 'PRESENT' : null}
      </p>
    </header>
    {summary ? (
      <Markdown
        options={{
          forceBlock: true,
          overrides: {
            p: {
              props: {
                className: 'summary',
              },
            },
          },
        }}
      >
        {summary}
      </Markdown>
    ) : null}
    {highlights && highlights.length ? (
      <ul className="points">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    ) : null}
  </article>
);

Job.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    position: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    startDate: PropTypes.string,
    endDate: PropTypes.string,
    current: PropTypes.bool,
    summary: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string.isRequired),
  }).isRequired,
};

export default Job;
