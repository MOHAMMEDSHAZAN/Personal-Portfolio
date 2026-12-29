import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProjectDetailPage } from '../src/pages/ProjectDetailPage';

describe('ProjectDetailPage', () => {
  it('renders AnesthAI SafeDose case study with prototype disclaimer', () => {
    render(
      <MemoryRouter initialEntries={['/projects/anesthai-safedose']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'AnesthAI SafeDose' })).toBeInTheDocument();
    expect(screen.getByText(/NOT an approved medical device/i)).toBeInTheDocument();
    expect(screen.getByText('VitalDB')).toBeInTheDocument();
  });

  it('renders private disclaimer for CodeImpact AI without GitHub link', () => {
    render(
      <MemoryRouter initialEntries={['/projects/codeimpact-ai']}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'CodeImpact AI' })).toBeInTheDocument();
    expect(screen.getByText(/Source repository is private/i)).toBeInTheDocument();
    expect(screen.queryByText(/View Public Repository/i)).not.toBeInTheDocument();
  });
});
