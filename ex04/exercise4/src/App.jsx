import JokeItem from './components/JokeList/JokeItem';
import { useState } from 'react'
import './App.css'

const JOKES = [{ id: 1, text: "Joke A"},
    {id: 2, text: "Joke B"}
];

function App() {
  const [selectedID, setSelectedID] = useState(null);

  return (
    <div>
      {JOKES.map(j => (
        <JokeItem key={j.id} joke={j} isSelected={selectedID === j.id}
        onSelect = {setSelectedID} />
      ))}
    </div>
  )
}

export default App
