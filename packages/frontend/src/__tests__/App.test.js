import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn();

// Helper to render App with query client
const renderApp = () => {
  const testQueryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );
};

describe('App Component', () => {
  beforeEach(() => {
    // Reset fetch mock before each test
    fetch.mockClear();
  });

  test('renders TODO App heading', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    renderApp();

    const headingElement = await screen.findByText(/TODO App/i);
    expect(headingElement).toBeInTheDocument();
  });

  describe('Delete Functionality', () => {
    test('should delete a todo when delete button is clicked', async () => {
      const user = userEvent.setup();
      const mockTodos = [
        { id: 1, title: 'Test Todo 1', completed: false },
        { id: 2, title: 'Test Todo 2', completed: false },
      ];

      // Mock initial fetch
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      });

      renderApp();

      // Wait for todos to load
      await screen.findByText('Test Todo 1');

      // Mock delete request
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      // Mock refetch after delete (returns todos without deleted item)
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 2, title: 'Test Todo 2', completed: false }],
      });

      // Click delete button for first todo
      const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
      await user.click(deleteButtons[0]);

      // Verify DELETE request was made
      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/todos/1'),
          expect.objectContaining({ method: 'DELETE' })
        );
      });
    });
  });

  describe('Stats Calculation', () => {
    test('should calculate and display correct incomplete count', async () => {
      const mockTodos = [
        { id: 1, title: 'Todo 1', completed: false },
        { id: 2, title: 'Todo 2', completed: true },
        { id: 3, title: 'Todo 3', completed: false },
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      });

      renderApp();

      await waitFor(() => {
        expect(screen.getByText('2 items left')).toBeInTheDocument();
      });
    });

    test('should calculate and display correct completed count', async () => {
      const mockTodos = [
        { id: 1, title: 'Todo 1', completed: false },
        { id: 2, title: 'Todo 2', completed: true },
        { id: 3, title: 'Todo 3', completed: true },
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      });

      renderApp();

      await waitFor(() => {
        expect(screen.getByText('2 completed')).toBeInTheDocument();
      });
    });

    test('should show 0 items left when all todos are completed', async () => {
      const mockTodos = [
        { id: 1, title: 'Todo 1', completed: true },
        { id: 2, title: 'Todo 2', completed: true },
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      });

      renderApp();

      await waitFor(() => {
        expect(screen.getByText('0 items left')).toBeInTheDocument();
      });
      await waitFor(() => {
        expect(screen.getByText('2 completed')).toBeInTheDocument();
      });

    });
  });

  describe('Empty State', () => {
    test('should display empty state message when there are no todos', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      });

      renderApp();

      await waitFor(() => {
        expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
      });
    });

    test('should not display empty state when todos exist', async () => {
      const mockTodos = [{ id: 1, title: 'Test Todo', completed: false }];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockTodos,
      });

      renderApp();

      await screen.findByText('Test Todo');

      expect(screen.queryByText(/no todos yet/i)).not.toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    test('should display error message when fetch fails', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      renderApp();

      await waitFor(() => {
        expect(screen.getByText(/error loading todos/i)).toBeInTheDocument();
      });
    });

    test('should handle non-ok response', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Server error' }),
      });

      renderApp();

      await waitFor(() => {
        expect(screen.getByText(/error loading todos/i)).toBeInTheDocument();
      });
    });
  });
});
