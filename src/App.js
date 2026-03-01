import { useNamesStore } from './users'

function App() {
  const names = useNamesStore((state) => state.names)

  return (
    <div>
      <h1>Имена</h1>
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App