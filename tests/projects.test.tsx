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

describe('Interactive project experiences', () => {
  it('switches genuine public screenshots and exposes a workflow', async () => {
    const { default: userEvent } = await import('@testing-library/user-event');
    const { within } = await import('@testing-library/react');
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/projects/opssentinel-ai']}><Routes><Route path="/projects/:slug" element={<ProjectDetailPage />} /></Routes></MemoryRouter>);
    const preview = within(screen.getByRole('region', { name: 'OpsSentinel AI interactive project preview' }));
    expect(preview.getByRole('img', { name: /Actual OpsSentinel AI Home page/i })).toHaveAttribute('src', '/projects/ops-home.webp');
    await user.click(preview.getByRole('button', { name: 'Incident management' }));
    expect(preview.getByRole('img', { name: /Actual OpsSentinel AI Incident management/i })).toHaveAttribute('src', '/projects/ops-incidents.webp');
    await user.click(preview.getByRole('button', { name: 'Workflow' }));
    await user.click(preview.getByRole('button', { name: /^Step 2:/ }));
    expect(preview.getByText('Step 2 of 5')).toBeInTheDocument();
    expect(preview.getByText(/Not a running application/)).toBeInTheDocument();
  });

  it('navigates private project capabilities while keeping the source repository private', async () => {
    const { default: userEvent } = await import('@testing-library/user-event');
    const { within } = await import('@testing-library/react');
    const user = userEvent.setup();
    render(<MemoryRouter initialEntries={['/projects/codeimpact-ai']}><Routes><Route path="/projects/:slug" element={<ProjectDetailPage />} /></Routes></MemoryRouter>);
    const preview = within(screen.getByRole('region', { name: 'CodeImpact AI interactive project preview' }));
    expect(preview.getByRole('img', { name: /Actual CodeImpact AI Home page/i })).toHaveAttribute('src', '/projects/codeimpact-home.webp');
    await user.click(preview.getByRole('button', { name: 'Features' }));
    expect(preview.getByText('Capability 1 of 5')).toBeInTheDocument();
    await user.click(preview.getByRole('button', { name: 'Next CodeImpact AI capability' }));
    expect(preview.getByText('Capability 2 of 5')).toBeInTheDocument();
    expect(preview.getByText(/Not an application screenshot/)).toBeInTheDocument();
  });
});
