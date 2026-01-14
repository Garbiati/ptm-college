import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('renders progress bar with value', () => {
    render(<ProgressBar value={50} />);
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuenow', '50');
  });

  it('clamps value to 0-100 range', () => {
    const { rerender } = render(<ProgressBar value={150} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');

    rerender(<ProgressBar value={-10} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('applies correct width based on value', () => {
    render(<ProgressBar value={75} />);
    const progressBar = screen.getByRole('progressbar');
    const inner = progressBar.querySelector('div');
    expect(inner).toHaveStyle({ width: '75%' });
  });

  it('applies size classes', () => {
    const { rerender } = render(<ProgressBar value={50} size="sm" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-1.5');

    rerender(<ProgressBar value={50} size="lg" />);
    expect(screen.getByRole('progressbar')).toHaveClass('h-4');
  });

  it('applies color classes', () => {
    const { rerender } = render(<ProgressBar value={50} color="blue" />);
    let inner = screen.getByRole('progressbar').querySelector('div');
    expect(inner).toHaveClass('bg-[#1E3A5F]');

    rerender(<ProgressBar value={50} color="green" />);
    inner = screen.getByRole('progressbar').querySelector('div');
    expect(inner).toHaveClass('bg-[#4A9BD9]');
  });

  it('shows label when showLabel is true', () => {
    render(<ProgressBar value={65} showLabel />);
    expect(screen.getByText('65%')).toBeInTheDocument();
  });
});
