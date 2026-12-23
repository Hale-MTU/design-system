import React from 'react';
import { TextField } from '@hale/design-system';

export const Search = () => {
  const [query, setQuery] = React.useState('');
  return <TextField value={query} onChange={setQuery} placeholder="Search drinks" leadingIcon="search" style={{ maxWidth: 320 }} />;
};

export const AmountWithUnit = () => {
  const [amount, setAmount] = React.useState('250');
  return <TextField label="Amount" value={amount} onChange={setAmount} suffix="ml" type="number" style={{ maxWidth: 320 }} />;
};

export const Disabled = () => (
  <TextField label="Amount" value="250" suffix="ml" disabled style={{ maxWidth: 320 }} />
);
