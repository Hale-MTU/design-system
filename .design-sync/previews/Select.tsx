import React from 'react';
import { Select } from '@hale/design-system';

export const WithLabel = () => {
  const [units, setUnits] = React.useState('Metric');
  return <Select label="Units" value={units} onChange={setUnits} options={['Metric', 'Imperial']} style={{ maxWidth: 320 }} />;
};

export const ValuesAndLabels = () => {
  const [lang, setLang] = React.useState('en');
  return (
    <Select label="Language" value={lang} onChange={setLang} style={{ maxWidth: 320 }}
      options={[{ value: 'en', label: 'English' }, { value: 'es', label: 'Español' }, { value: 'et', label: 'Eesti' }]} />
  );
};

export const Disabled = () => (
  <Select label="Units" value="Metric" disabled options={['Metric', 'Imperial']} style={{ maxWidth: 320 }} />
);
