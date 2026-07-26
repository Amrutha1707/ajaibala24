import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome!</h1>

      <h2>Hi, I'm Ajai Bala.K</h2>

      <p>
        A Computer Science Engineering student passionate about
        Web Development and learning new technologies.
      </p>

      <Link to="/projects">
        <button>View Projects</button>
      </Link>
    </div>
  );
}

export default Home;