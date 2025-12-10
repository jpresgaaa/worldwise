import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";

function Pricing() {
  return (
    <div>
      <PageNav />
      <h1>Pricing</h1>
      <Link to="/">
        <button>Back to home</button>
      </Link>
    </div>
  );
}

export default Pricing;
