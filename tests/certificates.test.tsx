import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CertificationsSection } from '../src/sections/CertificationsSection';
import { CERTIFICATES } from '../src/data/certificates';

describe('Original certificate gallery', () => {
  it('shows all supplied original certificate previews and opens a full-size document', async () => {
    const user = userEvent.setup();
    render(<CertificationsSection />);
    expect(CERTIFICATES).toHaveLength(13);
    expect(screen.getAllByRole('img')).toHaveLength(13);
    await user.click(screen.getByRole('button', { name: /Introduction to Machine Learning original certificate thumbnail/i }));
    const dialog = screen.getByRole('dialog', { name: /Introduction to Machine Learning certificate preview/i });
    expect(within(dialog).getByRole('img')).toHaveAttribute('src', '/certificates/nptel-ml.webp');
    expect(within(dialog).getByRole('link', { name: 'Full size' })).toHaveAttribute('href', '/certificates/nptel-ml.webp');
    await user.click(within(dialog).getByRole('button', { name: 'Next certificate' }));
    expect(within(dialog).getByRole('img')).toHaveAttribute('src', '/certificates/dl-tf-pt.webp');
    await user.click(within(dialog).getByRole('button', { name: 'Close certificate preview' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
