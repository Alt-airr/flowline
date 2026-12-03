import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import type { IProjectDTO } from '@/models/project.model';
import { renderWithProviders } from '@/testing/renderWithProviders';

import ProjectsContainer from './ProjectsContainer';

const pushMock = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}));

const PROJECT: IProjectDTO = {
  id: '6f1b2d3c-0000-4000-8000-000000000001',
  key: 'FLOW',
  name: 'Flowline',
  description: 'Board for the product team',
  color: '#6366F1',
  created_at: '2026-12-01T10:00:00Z',
  updated_at: '2026-12-01T10:00:00Z',
};

const mockFetch = (body: unknown, status = 200) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    statusText: 'OK',
    json: async () => body,
  }) as unknown as typeof fetch;
};

const page = (items: IProjectDTO[]) => ({
  items,
  total: items.length,
  limit: 50,
  offset: 0,
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe('ProjectsContainer', () => {
  it('requests projects on mount', async () => {
    mockFetch(page([PROJECT]));

    renderWithProviders(<ProjectsContainer />);

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    const [url] = (global.fetch as jest.Mock).mock.calls[0] as [string];
    expect(url).toContain('/api/v1/projects');
  });

  it('shows a loading state before the response arrives', () => {
    global.fetch = jest.fn(() => new Promise(() => {})) as unknown as typeof fetch;

    renderWithProviders(<ProjectsContainer />);

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders the returned projects', async () => {
    mockFetch(page([PROJECT]));

    renderWithProviders(<ProjectsContainer />);

    expect(await screen.findByText('Flowline')).toBeInTheDocument();
    expect(screen.getByText('FLOW')).toBeInTheDocument();
  });

  it('renders an empty state when there is nothing to show', async () => {
    mockFetch(page([]));

    renderWithProviders(<ProjectsContainer />);

    expect(await screen.findByText('No projects yet')).toBeInTheDocument();
  });

  it('renders an error state when the request fails', async () => {
    mockFetch({ error: { code: 'internal_error', message: 'boom', details: {} } }, 500);

    renderWithProviders(<ProjectsContainer />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });

  it('navigates to the board when a project is opened', async () => {
    mockFetch(page([PROJECT]));

    renderWithProviders(<ProjectsContainer />);
    await userEvent.click(await screen.findByRole('button', { name: 'Open board' }));

    expect(pushMock).toHaveBeenCalledWith(`/project/${PROJECT.id}`);
  });

  it('uses the view mode held in the store', async () => {
    mockFetch(page([PROJECT]));

    const { store } = renderWithProviders(<ProjectsContainer />, {
      preloadedState: {
        projects: { searchQuery: '', viewMode: 'list', selectedProjectId: null },
      },
    });

    await screen.findByText('Flowline');
    expect(store.getState().projects.viewMode).toBe('list');
  });
});
