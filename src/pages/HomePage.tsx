import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";

function HomePage() {
  return (
    <>
      <PageNav />
      <h1>Home</h1>
      <Link to="/app">Go to the app</Link>
    </>
  );
}

export default HomePage;
