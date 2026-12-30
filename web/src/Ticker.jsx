const message = "🏍️ Find your perfect ride  •  Compare bikes side by side  •  Your next adventure starts here  •  ";

function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        <span>{message.repeat(2)}</span>
        <span aria-hidden="true">{message.repeat(2)}</span>
      </div>
    </div>
  );
}

export default Ticker;