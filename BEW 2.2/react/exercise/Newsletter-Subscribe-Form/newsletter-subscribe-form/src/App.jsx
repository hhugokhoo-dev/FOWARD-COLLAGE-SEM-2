import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div>
        <p style={{ color: "green" }}>
          Please check your email ({email}) for confirmation
        </p>
        <button onClick={handleReset}>Subscribe to another email</button>
        {/* if no {} =only work when clicked */}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Subscribe to our newsletter</h2>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        //the word in target
        required
      />
      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        //server wheter got @ or not
        required
      />
      <button type="submit">Subscribe</button>
    </form>
  );
}

export default App;
