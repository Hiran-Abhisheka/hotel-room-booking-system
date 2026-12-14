// Unit test for the reduced-motion path of the animated counter (D6).
import { render, screen } from '@testing-library/react';
import useCountUp from '../../src/hooks/useCountUp';

function Counter({ target }) {
  const { ref, value } = useCountUp(target);

  return <span ref={ref}>{value}</span>;
}

describe('useCountUp', () => {
  it('jumps straight to the final value when reduced motion is requested', () => {
    window.matchMedia = jest.fn().mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      addEventListener() {},
      removeEventListener() {},
    });

    render(<Counter target={42} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });
});
