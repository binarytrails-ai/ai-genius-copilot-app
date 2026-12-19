import { Wordmark } from '../components/brand/Wordmark';
import { BoardSlot } from '../features/board';
import { CoffeeIllustration } from '../illustrations';
import './Board.css';

export function Board() {
  return (
    <div className="board">
      <header className="board__header">
        <Wordmark tone="cream" size="lg" />
        <h1 className="board__title">Barista board</h1>
      </header>
      <main className="board__main">
        <BoardSlot />
        <section className="board__empty" aria-labelledby="board-empty-heading">
          <CoffeeIllustration className="board__empty-art" />
          <h2 id="board-empty-heading">Orders will appear here</h2>
          <p>New orders from the kiosk show up on this screen as soon as they're placed.</p>
        </section>
      </main>
    </div>
  );
}
