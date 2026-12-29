import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { App } from '../src/App';

describe('Portfolio App', () => {
  beforeEach(() => {
    sessionStorage.setItem('ms_intro_seen_session', '1');
    localStorage.removeItem('ms_portfolio_sound');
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

  it('switches skill categories in the interactive carousel', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Programming Languages' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Java' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Next skill' }));
    expect(screen.getByRole('heading', { level: 3, name: 'Python' })).toBeInTheDocument();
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
