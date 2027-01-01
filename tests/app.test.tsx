import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { App } from '../src/App';

describe('Portfolio App', () => {
  beforeEach(() => {
    sessionStorage.setItem('ms_intro_seen_session', '1');
    localStorage.removeItem('ms_portfolio_sound');
    localStorage.removeItem('ms_portfolio_palette');
    localStorage.removeItem('ms_portfolio_custom_color');
    localStorage.removeItem('ms_portfolio_theme');
    vi.mocked(HTMLMediaElement.prototype.play).mockClear();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => [],
      }),
    );
  });

  it('renders hero heading, academic credentials, and navigation', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/MOHAMMED/i);
    expect(screen.getAllByText(/9\.27 CGPA/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /Explore My Projects/i })).toBeInTheDocument();
  });

  it('filters projects when clicking a category pill', async () => {
    const user = userEvent.setup();
    render(<App />);
    const projectsSection = document.getElementById('projects')!;
    await user.click(within(projectsSection).getByRole('button', { name: 'Healthcare' }));
    expect(within(projectsSection).getByRole('heading', { name: 'AnesthAI SafeDose' })).toBeInTheDocument();
    expect(within(projectsSection).queryByRole('heading', { name: 'CrisisVerse AI' })).not.toBeInTheDocument();
  });

  it('shows a real academic project screenshot and supports gallery/list browsing and search', async () => {
    const user = userEvent.setup();
    render(<App />);
    const projects = within(document.getElementById('projects')!);
    expect(projects.getByRole('img', { name: /Actual AnesthAI SafeDose home page/i })).toHaveAttribute('src', '/projects/anesthai-landing.webp');
    await user.click(within(projects.getByRole('group', { name: 'AnesthAI application screenshots' })).getByRole('button', { name: 'Dashboard' }));
    expect(projects.getByRole('img', { name: /Actual AnesthAI SafeDose perioperative/i })).toHaveAttribute('src', '/projects/anesthai-dashboard.webp');
    expect(within(projects.getByRole('group', { name: 'AnesthAI application screenshots' })).getByRole('button', { name: 'Dashboard' })).toHaveAttribute('aria-pressed', 'true');
    expect(projects.getByRole('status')).toHaveTextContent('13 of 13 projects');
    expect(projects.getByRole('heading', { name: 'Veloura' })).toBeInTheDocument();
    for (const title of ['RetinaGuard AI', 'PhotoWise AI', 'HeartCheck DL', 'ALS Voice Screening', 'SmartGig', 'Quran Website', 'Advanced Java EventApp']) {
      expect(projects.queryByRole('heading', { name: title })).not.toBeInTheDocument();
    }
    await user.click(projects.getByRole('button', { name: 'Public repositories' }));
    expect(projects.queryByRole('heading', { name: 'Veloura' })).not.toBeInTheDocument();
    await user.click(projects.getByRole('button', { name: 'All work' }));
    await user.click(projects.getByRole('button', { name: 'List' }));
    expect(projects.getByRole('button', { name: 'List' })).toHaveAttribute('aria-pressed', 'true');
    await user.type(projects.getByRole('searchbox', { name: 'Search projects' }), 'TaskNova');
    expect(projects.getByRole('status')).toHaveTextContent('1 of 13 projects');
    expect(projects.getByRole('heading', { name: 'TaskNova' })).toBeInTheDocument();
    expect(projects.queryByRole('heading', { name: 'AnesthAI SafeDose' })).not.toBeInTheDocument();
    await user.click(projects.getByRole('button', { name: 'Clear filters' }));
    expect(projects.getByRole('status')).toHaveTextContent('13 of 13 projects');
    expect(projects.getByRole('link', { name: 'View case study: CodeImpact AI' })).toHaveAttribute('href', '/projects/codeimpact-ai');
    expect(projects.queryByRole('link', { name: 'CodeImpact AI GitHub repository' })).not.toBeInTheDocument();
  });

  it('provides the exact supplied resume PDF and flips to the recruiter summary', async () => {
    const user = userEvent.setup();
    render(<App />);
    const resume = within(document.getElementById('resume')!);
    expect(resume.getByRole('link', { name: 'View PDF' })).toHaveAttribute('href', '/resume/Mohammed_Shazan_Resume.pdf');
    expect(resume.getByRole('link', { name: 'Download Resume' })).toHaveAttribute('download', 'Mohammed_Shazan_Resume.pdf');
    expect(resume.getByRole('img', { name: /Preview of Mohammed Shazan/i })).toHaveAttribute('src', '/resume/resume-preview.webp');
    await user.click(resume.getByRole('button', { name: 'Flip Resume' }));
    expect(resume.getByRole('button', { name: 'Show Resume' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(resume.getByRole('button', { name: 'Show Resume' }));
    expect(resume.getByRole('img', { name: /Preview of Mohammed Shazan/i })).toBeInTheDocument();
  });

  it('shows the chronological journey and genuine milestone evidence', async () => {
    const user = userEvent.setup();
    render(<App />);
    const journey = within(document.getElementById('experience')!);
    expect(journey.getByRole('heading', { name: 'My Journey' })).toBeInTheDocument();
    expect(journey.getByText('Seventh semester completed · final year of B.E.')).toBeInTheDocument();
    await user.click(journey.getByRole('button', { name: /Learning by building/ }));
    expect(journey.getByRole('img', { name: 'Original NPTEL Big Data Computing certificate' })).toHaveAttribute('src', '/certificates/nptel-big-data.webp');
    await user.click(journey.getByRole('button', { name: /The next chapter/ }));
    expect(journey.getByText('Expected B.E. graduation · 2027')).toBeInTheDocument();
  });

  it('switches skill categories in the interactive carousel', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Programming Languages' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Java' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next skill' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Python' })).toBeInTheDocument();
  });

  it('changes every palette from the theme selector and remembers the selected palette', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('button', { name: 'Choose portfolio theme' }));
    const paletteGroup = screen.getByRole('group', { name: 'Color themes' });
    expect(within(paletteGroup).getAllByRole('button')).toHaveLength(36);
    await user.click(screen.getByRole('button', { name: 'Green' }));
    expect(within(paletteGroup).getAllByRole('button')).toHaveLength(6);
    await user.type(screen.getByRole('searchbox', { name: 'Search color themes' }), 'Emerald');
    expect(within(paletteGroup).getAllByRole('button')).toHaveLength(1);
    await user.click(within(paletteGroup).getByRole('button', { name: 'Emerald' }));
    expect(document.documentElement.dataset.palette).toBe('emerald');
    expect(document.documentElement.style.getPropertyValue('--theme-swatch')).toBe('#10B981');
    expect(localStorage.getItem('ms_portfolio_palette')).toBe('emerald');
    expect(within(paletteGroup).getByRole('button', { name: 'Emerald' })).toHaveAttribute('aria-pressed', 'true');
    unmount();
    render(<App />);
    expect(document.documentElement.dataset.palette).toBe('emerald');
  });

  it('supports a custom color and independent light or dark appearance', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Choose portfolio theme' }));
    fireEvent.change(screen.getByLabelText('Custom theme color'), { target: { value: '#f97316' } });
    expect(document.documentElement.dataset.palette).toBe('custom');
    expect(localStorage.getItem('ms_portfolio_custom_color')).toBe('#f97316');
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    expect(document.documentElement).toHaveClass('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.style.colorScheme).toBe('light');
    expect(document.documentElement.dataset.palette).toBe('custom');
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('plays a sound for navigation clicks and persists the mute preference', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Programming Languages' }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Mute interface sounds' }));
    expect(localStorage.getItem('ms_portfolio_sound')).toBe('off');
    const count = vi.mocked(HTMLMediaElement.prototype.play).mock.calls.length;
    await user.click(screen.getByRole('button', { name: 'Next skill' }));
    expect(vi.mocked(HTMLMediaElement.prototype.play).mock.calls.length).toBe(count);
    await user.click(screen.getByRole('button', { name: 'Enable interface sounds' }));
    expect(localStorage.getItem('ms_portfolio_sound')).toBe('on');
    expect(vi.mocked(HTMLMediaElement.prototype.play).mock.calls.length).toBeGreaterThan(count);
  });

  it('opens Ask Shazan assistant and answers verified questions', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Open Ask Shazan assistant/i }));
    await user.click(screen.getByRole('button', { name: /Explain AnesthAI SafeDose/i }));
    expect(screen.getAllByText(/not an approved medical device/i).length).toBeGreaterThan(0);
  });
});
