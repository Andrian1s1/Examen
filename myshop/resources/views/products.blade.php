<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Products</title>
    <link href="/css/products.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  </head>
  <body class="bg-light">
    <div class="container py-5">
      <div class="page-header">
        <div>
          <h1>Product Management</h1>
          <div class="subtitle">Professional Inventory Control System</div>
        </div>
      </div>

      <div id="messages"></div>

      <div class="row panels">
        <div class="col-left">
          <div class="card mb-4">
            <div class="card-body">
              <h5 class="card-title">Add / Edit Product</h5>
              <form id="product-form">
                <input type="hidden" id="product-id">
                <div class="form-group mb-3">
                  <label class="form-label">Name</label>
                  <input type="text" id="name" class="form-control" required>
                </div>
                <div class="form-group mb-3">
                  <label class="form-label">Price</label>
                  <input type="number" id="price" class="form-control" step="0.01">
                </div>
                <div class="form-group mb-3">
                  <label class="form-label">Stock</label>
                  <input type="number" id="stock" class="form-control">
                </div>
                <div class="form-group mb-3">
                  <label class="form-label">Category</label>
                  <input type="text" id="category" class="form-control">
                </div>
                <div class="d-flex gap-2">
                  <button type="submit" class="btn-save" id="submit-btn">Save</button>
                  <button type="button" class="btn-reset" id="reset-btn">Reset</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div class="col-right">
          <div class="card products-card">
            <div class="card-body">
              <h5 class="card-title">Products</h5>
              <div class="table-responsive">
                <table id="products-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Category</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary bar removed as requested -->
    </div>

    <script src="/js/products.js"></script>
  </body>
</html>
