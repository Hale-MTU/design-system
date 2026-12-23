import React from 'react';
import { StepBar } from '@hale/design-system';

export const MiddleStep = () => <StepBar onBack={() => {}} onNext={() => {}} style={{ maxWidth: 400 }} />;

export const FirstStep = () => <StepBar onNext={() => {}} style={{ maxWidth: 400 }} />;

export const NotDoneYet = () => <StepBar onBack={() => {}} style={{ maxWidth: 400 }} />;

export const LastStep = () => <StepBar nextLabel="Import" onBack={() => {}} onNext={() => {}} style={{ maxWidth: 400 }} />;
