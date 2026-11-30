import { useEffect, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { RotateCcw, ArrowLeft, Sparkles, Disc3, Music, Zap, Heart, Star, Gem, Flame } from 'lucide-react';
import { Button } from '@/components/ui/button';

const pieces: Record<string, string> = { wk: '♔', wq: '♕', wr: '♖', wb: '♗', wn: '♘', wp: '♙', bk: '♚', bq: '♛', br: '♜', bb: '♝', bn: '♞', bp: '♟' };
export function ChessGame() {
  const game = useRef(new Chess());
  const [fen, setFen] = useState(game.current.fen());
  const [selected, setSelected] = useState<Square | null>(null);
  const chess = game.current;
  const legal = selected ? chess.moves({ square: selected, verbose: true }).map(m => m.to) : [];
  function move(square: Square) {
    if (selected && legal.includes(square)) { chess.move({ from: selected, to: square, promotion: 'q' }); setSelected(null); setFen(chess.fen()); }
    else { const piece = chess.get(square); setSelected(piece?.color === chess.turn() ? square : null); }
  }
  const status = chess.isCheckmate() ? `${chess.turn() === 'w' ? 'Black' : 'White'} wins` : chess.isDraw() ? 'Draw' : `${chess.turn() === 'w' ? 'White' : 'Black'} to move${chess.isCheck() ? ' · Check' : ''}`;
  return <div className="mx-auto max-w-xl"><div className="mb-5 flex items-center justify-between"><p role="status" className="font-bold">{status}</p><div className="flex gap-2"><Button variant="outline" size="icon" title="Undo move" aria-label="Undo move" onClick={() => { chess.undo(); setSelected(null); setFen(chess.fen()); }}><ArrowLeft /></Button><Button variant="outline" size="icon" title="New chess game" aria-label="New chess game" onClick={() => { chess.reset(); setSelected(null); setFen(chess.fen()); }}><RotateCcw /></Button></div></div><div className="grid aspect-square w-full grid-cols-8 overflow-hidden border border-ink" aria-label="Chess board" data-position={fen}>{chess.board().flat().map((piece, i) => { const square = `${'abcdefgh'[i % 8]}${8 - Math.floor(i / 8)}` as Square; return <Button key={square} variant="ghost" aria-label={`${square}${piece ? ` ${piece.color === 'w' ? 'white' : 'black'} ${piece.type}` : ''}`} aria-pressed={selected === square} disabled={chess.isGameOver()} className={`aspect-square h-auto w-full rounded-none p-0 font-serif text-3xl md:text-5xl ${selected === square ? 'bg-primary text-primary-foreground' : (Math.floor(i / 8) + i % 8) % 2 ? 'bg-violet text-ink-foreground' : 'bg-mist text-ink'} ${legal.includes(square) ? 'ring-2 ring-inset ring-primary' : ''}`} onClick={() => move(square)}>{piece ? pieces[piece.color + piece.type] : legal.includes(square) ? '·' : ''}</Button>; })}</div><p className="mt-5 text-sm text-muted-foreground">Local two-player · Standard chess · Automatic queen promotion</p></div>;
}

const icons = [Sparkles, Disc3, Music, Zap, Heart, Star, Gem, Flame];
function shuffledDeck() { return [...Array(16)].map((_, i) => ({ id: i, symbol: i % 8 })).sort(() => Math.random() - 0.5); }
export function MemoryGame() {
  const [deck, setDeck] = useState(shuffledDeck);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open;
    if (a === undefined || b === undefined) return;
    if (deck[a]?.symbol === deck[b]?.symbol) { setMatched(old => [...old, a, b]); setOpen([]); return; }
    const timer = setTimeout(() => setOpen([]), 850);
    return () => clearTimeout(timer);
  }, [open, deck]);
  return <div className="mx-auto max-w-xl"><div className="mb-5 flex items-center justify-between"><p role="status" className="font-bold">{matched.length === 16 ? 'All pairs found!' : `${matched.length / 2} / 8 pairs`} · {moves} moves</p><Button variant="outline" size="icon" aria-label="New matching game" title="New matching game" onClick={() => { setDeck(shuffledDeck()); setOpen([]); setMatched([]); setMoves(0); }}><RotateCcw /></Button></div><div className="grid aspect-square grid-cols-4 gap-3">{deck.map((card, i) => { const shown = open.includes(i) || matched.includes(i); const Icon = icons[card.symbol] ?? Sparkles; return <Button key={card.id} variant="ghost" className={`aspect-square h-auto rounded p-0 ${shown ? 'bg-primary text-primary-foreground' : 'bg-ink text-ink-foreground'} ${matched.includes(i) ? 'opacity-60' : ''}`} aria-label={`Card ${i + 1}${shown ? `, symbol ${card.symbol + 1}` : ', face down'}`} disabled={shown || open.length === 2} onClick={() => { setOpen(old => [...old, i]); if (open.length === 1) setMoves(old => old + 1); }}>{shown ? <Icon className="size-9 md:size-12" /> : <span className="font-display text-3xl">a.</span>}</Button>; })}</div></div>;
}