import { useState, useRef } from "react";

function App() {
  const users = ["Ragul", "Azii", "balaji"];

  const [result, setResult] = useState("");
  const inputRef = useRef(null);

  const handleSearch = () => {
    const searchName = inputRef.current.value;

    if (users.includes(searchName)) {
      setResult(searchName);
    } else {
      setResult("User Not Found");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2> Search User</h2>

      <input
        type="text"
        ref={inputRef}
        placeholder="Enter user name"
      />

      <br />
      <br />

      <button onClick={handleSearch}>
        Search
      </button>

      <h3>{result}</h3>
    </div>
  );
}

export default App;