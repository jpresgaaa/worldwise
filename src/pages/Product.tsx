import { Link } from "react-router-dom";
import PageNav from "../components/PageNav";

function Product() {
  return (
    <>
      <PageNav />
      <div>
        <h1>Product</h1>
        <Link to="/">
          <button>Back to home</button>
        </Link>
      </div>
    </>
  );
}

export default Product;
