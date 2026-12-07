import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import { Pages } from '@/types/general.types';

const renderWithRouter = (ui: ReactNode) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

vi.mock('react-redux', () => ({
  useSelector: (fn: any) =>
    fn({
      general: {
        isShowSettings: false,
        userdata: { id: 'id', username: 'username' },
      },
    }),
}));

const { mockLocation } = vi.hoisted(() => {
  return { mockLocation: vi.fn() };
});

vi.mock(import('react-router'), async importOriginal => {
  const actual = await importOriginal();
  return {
    ...actual,
    useLocation: mockLocation,
  };
});

beforeEach(() => {
  vi.resetAllMocks();
});

describe('App', () => {
  it('should rendered', () => {
    mockLocation.mockReturnValue({ pathname: `/${Pages.GAME}` });

    renderWithRouter(<App />);
  });

  it('should has h-dvh class if pathname is /game', () => {
    mockLocation.mockReturnValue({ pathname: `/${Pages.GAME}` });

    renderWithRouter(<App />);

    const appDiv = screen.getByRole('app-div');

    expect(appDiv).toHaveClass('h-dvh');
  });

  it('should not has h-dvh class if pathname is not /game', () => {
    mockLocation.mockReturnValue({ pathname: `/${Pages.LOBBY}` });

    renderWithRouter(<App />);

    const appDiv = screen.getByRole('app-div');

    expect(appDiv).not.toHaveClass('h-dvh');
  });

  it('should render settings modal if isShowSettings is true', async () => {
    vi.resetModules();

    vi.doMock('react-redux', () => ({
      useSelector: (fn: any) =>
        fn({
          general: {
            isShowSettings: true,
            userdata: { id: 'id', username: 'username' },
          },
        }),
      useDispatch: () => vi.fn(),
    }));

    mockLocation.mockReturnValue({ pathname: `/${Pages.GAME}` });

    // eslint-disable-next-line unicorn/no-await-expression-member
    const App = (await import('./App')).default;
    renderWithRouter(<App />);

    const settingsModal = screen.getByRole('settings-modal');

    expect(settingsModal).toBeInTheDocument();
  });
});
