import { useState, useEffect } from 'react'
import './App.css'
import JokeDisplay from './JokeDisplay.jsx'

function App() {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(true);

  // Function to fetch a new joke from the API
  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://v2.jokeapi.dev/joke/Programming?type=single");
      const data = await response.json();
      
      if (data.joke) {
        setJoke(data.joke);
      } else {
        setJoke("Oops! Couldn't find a joke this time.");
      }
    } catch (error) {
      console.error("Error fetching joke:", error);
      setJoke("Failed to fetch a joke. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // useEffect to fetch a joke on the initial load
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="container">
      <h1>Programming Joke Generator</h1>
      <JokeDisplay joke={joke} loading={loading} />
      <button onClick={fetchJoke} disabled={loading}>
        {loading ? "Fetching..." : "Get New Joke"}
      </button>
    </div>
  )
}

export default App