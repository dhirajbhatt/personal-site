import React from 'react';
import PropTypes from 'prop-types';

const Patents = ({ data }) => (
  <div className="patents">
    <div className="link-to" id="patents-ip" />
    <div className="title">
      <h3>Patents &amp; Intellectual Property</h3>
    </div>
    <ul className="points">
      {data.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

Patents.propTypes = {
  data: PropTypes.arrayOf(PropTypes.string),
};

Patents.defaultProps = {
  data: [],
};

export default Patents;
