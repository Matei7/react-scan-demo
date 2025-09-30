import React from 'react';

const FormSection = ({ title, children }) => (
  <section className="card">
    <h3>{title}</h3>
    {children}
  </section>
);

export default FormSection;
