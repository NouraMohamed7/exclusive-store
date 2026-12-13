import React, { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../../Apis/api";
import { Table, Button, Spinner, Pagination } from "react-bootstrap";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductsPanel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const token = localStorage.getItem("token");

  const fetchProducts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await getProducts(token, page);
      setProducts(res.data.data);
      setTotalPages(res.data.pages);
      setCurrentPage(page);
    } catch (error) {
      toast.error(error?.message || "Failed to load products!");
      console.error(error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDeleteProduct = (id) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete this product?</p>
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            marginTop: "10px",
          }}
        >
          <Button
            size="sm"
            variant="danger"
            onClick={async () => {
              try {
                await deleteProduct(token, id);
                toast.dismiss();
                toast.success("Product deleted successfully!");
                if (products.length === 1 && currentPage > 1) {
                  fetchProducts(currentPage - 1);
                } else {
                  fetchProducts(currentPage);
                }
              } catch (error) {
                toast.error(error?.message || "Failed to delete product!");
                console.error("Delete product error:", error);
              }
            }}
          >
            Confirm
          </Button>
          <Button size="sm" variant="secondary" onClick={() => toast.dismiss()}>
            Cancel
          </Button>
        </div>
      </div>,
      { autoClose: false }
    );
  };

  const renderPagination = () => {
    let items = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
      items.push(
        <Pagination.Item key={1} onClick={() => fetchProducts(1)}>
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(<Pagination.Ellipsis key="start-ellipsis" disabled />);
      }
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => fetchProducts(number)}
        >
          {number}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<Pagination.Ellipsis key="end-ellipsis" disabled />);
      }
      items.push(
        <Pagination.Item
          key={totalPages}
          onClick={() => fetchProducts(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return (
      <Pagination
        className="justify-content-center mt-3"
        style={{ userSelect: "none" }}
      >
        <Pagination.Prev
          onClick={() => currentPage > 1 && fetchProducts(currentPage - 1)}
          disabled={currentPage === 1}
        />
        {items}
        <Pagination.Next
          onClick={() =>
            currentPage < totalPages && fetchProducts(currentPage + 1)
          }
          disabled={currentPage === totalPages}
        />
      </Pagination>
    );
  };

  return (
    <div className="container-fluid mt-4 px-3 px-md-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2 mb-3">
        <h3>Products Management</h3>
      </div>

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <>
          <div className="table-container">
            <Table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rate</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((product) => (
                    <tr key={product._id}>
                      <td data-label="Name">{product.name}</td>
                      <td data-label="Description">{product.description}</td>
                      <td data-label="Price">{product.price}</td>
                      <td data-label="Stock">{product.stock}</td>
                      <td data-label="Rate">{product.rate}</td>
                      <td data-label="Actions" className="action-buttons">
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteProduct(product._id)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
          {renderPagination()}
        </>
      )}
    </div>
  );
};

export default ProductsPanel;
