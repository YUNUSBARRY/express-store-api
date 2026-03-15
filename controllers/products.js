const Product = require("../models/products");

// Static example endpoint (for testing or learning purposes)
module.exports.getAllProductsStatic = async (req, res) => {
  const search = "ab";

  // Fetch products from the database
  // Select only 'name' and 'price' fields
  // Limit results to 2 documents
  const products = await Product.find({ price: { $gt: 20 } })
    .select("name price")
    .limit(100)
    .skip(2);

  // Send response with products and total number of hits
  res.status(200).json({ nbHits: products.length, products });
};

// Dynamic endpoint that supports filtering, sorting, and field selection
module.exports.getAllProducts = async (req, res) => {
  // Extract query parameters from the GET request
  const { name, featured, company, sort, fields, numericFilters } = req.query;

  // Initialize an empty object to store MongoDB query filters
  const queryObject = {};

  // Filter by product name using regex for case-insensitive partial match
  if (name) {
    queryObject.name = { $regex: name, $options: "i" };
  }

  // Filter by 'featured' status, converting string to Boolean
  if (featured) {
    queryObject.featured = featured === "true";
  }

  // Filter by company if provided
  if (company) {
    queryObject.company = company;
  }

  if (numericFilters) {
    // operatorMap, regEx, filters
    const operatorMap = {
      ">": "$gt",
      ">=": "$gte",
      "=": "$eq",
      "<": "$lt",
      "<=": "$lte",
    };

    const regEx = /\b(<|<=|=|>|>=)\b/g;
    let filters = numericFilters.replace(
      regEx,
      (match) => `-${operatorMap[match]}-`,
    );

    const options = ["price", "rating"];
    filters = filters.split(",").forEach((item) => {
      const [field, operator, value] = item.split("-");
      if (options.includes(field)) {
        queryObject[field] = { [operator]: Number(value) };
      }
    });
    console.log(filters);
  }

  console.log(queryObject);

  // Build a Mongoose query using the filters
  let result = Product.find(queryObject);

  // Apply sorting if specified; otherwise, sort by creation date
  if (sort) {
    // Convert comma-separated sort fields into space-separated string for Mongoose
    const sortList = sort.split(",").join(" ");
    result = result.sort(sortList);
  } else {
    result = result.sort("createdAt");
  }

  // Select specific fields if requested in query parameters
  if (fields) {
    const fieldsList = fields.split(",").join(" ");
    result = result.select(fieldsList);
  }

  // pagination
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  result = result.skip(skip).limit(limit);

  // Execute the query and wait for the results
  const products = await result;

  // Send the filtered, sorted, and optionally field-limited products as JSON response
  res.status(200).json({ products, nbHits: products.length });
};

let numericFilters = "price>40,rating>=4";
