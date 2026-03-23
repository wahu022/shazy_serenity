import axios from "axios";
import { useState } from "react";
import Navbar from "./Navbar";

const AddProductComponent = () => {
  let [product_name, SetProductName] = useState("");
  let [product_description, SetProductDescription] = useState("");
  let [product_cost, SetProductCost] = useState("");
  let [product_category, SetProductCategory] = useState("");
  let [product_image, SetProductImage] = useState("");

  let [loading, setloading] = useState("");
  let [error, seterror] = useState("");
  let [success, setsuccess] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    seterror("");
    setsuccess("");
    setloading("please ....");
    try {
      // box/ envelop to put product  data in for transmission
      const product_data = new FormData();
      // add end product information needed to the box
      product_data.append("product_name", product_name);
      product_data.append("product_description", product_description);
      product_data.append("product_cost", product_cost);
      product_data.append("product_category", product_category);
      product_data.append("product_image", product_image);
      // use axious (messager) to send the data to the server
      const response = await axios.post(
        "https://shazy.alwaysdata.net/api/add_product",
        product_data,
      );
      console.log(response);
      if (response.status === 200) {
        setloading("");
        setsuccess(response.data.message);

        // clear the form
        SetProductName("");
        SetProductDescription("");
        SetProductCategory("");
        SetProductCost("");
        SetProductImage("");
      }
    } catch (error) {
      seterror(error.message);
      setloading("");
    }
  };
  return (
    <div className="row justify-content-center mt-4">
      <Navbar/>
      <div className="col-md-6 card shadow p-4">
        <h2>Add Products</h2>

        <h5 className="text-danger">{error}</h5>
        <h5 className="text-warning">{loading}</h5>
        <h5 className="text-success">{success}</h5>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control"
            placeholder=" Enter Product Name"
            onChange={(e) => {
              SetProductName(e.target.value);
            }}
            value={product_name}
          />
          <br />
          <textarea
            className="form-control"
            rows={7}
            onChange={(e) => {
              SetProductDescription(e.target.value);
            }}
            value={product_description}
            placeholder="Enter Product Description"
          ></textarea>
          <br />
          <input
            type="text"
            className="form-control"
            placeholder="Enter Product Cost"
            onChange={(e)=>{SetProductCost(e.target.value)}}
            value={product_cost}
          />
          <br />
          <label htmlFor="" className="form-label">
            Product Category
          </label>
          <select className="form-control" required
            onChange=
            {(e) => {
              SetProductCategory(e.target.value);
            }}>
            <option value="Cerave">Cleansers</option>
            <option value="Garnier">Moisturizer</option>
            <option value="La-Roche-posay">Suncreen</option>
            <option values="UNcover">Toner</option>
          </select>
          <br />
          <label htmlFor="" className="form-label">
            product Image
          </label>
          <input
            type="file"
            className="form-control"
            required
            accept="image/*"
            onChange={(e) => {
              SetProductImage(e.target.files[0]);
            }}
            placeholder="Enter Product  image"
          />
          <br />
          <button className="btn btn-dark">Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default AddProductComponent;
