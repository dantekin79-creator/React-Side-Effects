const JokeDisplay = ({ joke, loading }) => {
  if (loading) {
    return <p className="loading-text">Loading a funny joke for you...</p>;
  }

  return (
    <div className="joke-container">
      <p className="joke-text">{joke || "No joke found."}</p>
    </div>
  );
};

export default JokeDisplay;