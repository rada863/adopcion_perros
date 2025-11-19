import React from 'react';

const Footer = ({ descripcion }) => {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-4">
      <p>{descripcion}</p>
    </footer>
  );
};

export default Footer;