import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  theme: 'light' as 'light' | 'dark',
  render: vi.fn(),
  createRoot: vi.fn(() => ({ render: mocks.render })),
  Provider: vi.fn(() => null),
  RouterProvider: vi.fn(() => null),
}));

vi.mock('react-dom/client', () => ({
  createRoot: mocks.createRoot,
}));

vi.mock('react-router/dom', () => ({
  RouterProvider: mocks.RouterProvider,
}));

vi.mock('react-redux', () => ({
  Provider: mocks.Provider,
}));

vi.mock('./app/router/router', () => ({
  default: {},
}));

vi.mock('./i18n', () => ({}));

vi.mock('./utils/storage', () => ({
  default: class {
    public getTheme() {
      return mocks.theme;
    }
  },
}));

describe('main entry point', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    document.body.innerHTML = '<div id="root"></div>';
    document.documentElement.classList.remove('dark');
    mocks.theme = 'light';
  });

  it('mounts the app into root and adds dark theme class for dark preference', async () => {
    mocks.theme = 'dark';

    await import('./main');

    expect(mocks.createRoot).toHaveBeenCalledWith(
      document.querySelector('#root')
    );
    expect(mocks.render).toHaveBeenCalledOnce();
    expect(document.documentElement).toHaveClass('dark');
  });

  it('does not add dark theme class for light preference', async () => {
    await import('./main');

    expect(mocks.createRoot).toHaveBeenCalledWith(
      document.querySelector('#root')
    );
    expect(mocks.render).toHaveBeenCalledOnce();
    expect(document.documentElement).not.toHaveClass('dark');
  });
});
