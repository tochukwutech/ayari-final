import { fireEvent, render, screen, cleanup, waitFor } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { ChessGame, MemoryGame } from '@/components/site/ArcadeGames';

afterEach(cleanup);
it('plays and undoes a chess move', () => {
  render(<ChessGame />);
  fireEvent.click(screen.getByRole('button', { name: 'e2 white p' }));
  fireEvent.click(screen.getByRole('button', { name: /^e4$/ }));
  expect(screen.getByRole('status')).toHaveTextContent('Black to move');
  expect(screen.getByRole('button', { name: 'e4 white p' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Undo move' }));
  expect(screen.getByRole('button', { name: 'e2 white p' })).toBeInTheDocument();
});
it('reveals matching cards and starts a new round', async () => {
  render(<MemoryGame />);
  fireEvent.click(screen.getByRole('button', { name: 'Card 1, face down' }));
  fireEvent.click(screen.getByRole('button', { name: 'Card 2, face down' }));
  expect(screen.getByRole('status')).toHaveTextContent('1 moves');
  await waitFor(() => expect(screen.getByRole('button', { name: 'New matching game' })).toBeEnabled());
  fireEvent.click(screen.getByRole('button', { name: 'New matching game' }));
  expect(screen.getByRole('status')).toHaveTextContent('0 / 8 pairs · 0 moves');
  expect(screen.getByRole('button', { name: 'Card 1, face down' })).toBeInTheDocument();
});