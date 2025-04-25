import { Search, SentimentDissatisfied } from "@mui/icons-material";
import {
  CircularProgress,
  Grid,
  InputAdornment,
  TextField,
} from "@mui/material";
import { grid } from "@mui/system";
// import Link from '@mui/joy/Link';
import { Box } from "@mui/system";
import axios from "axios";
import { useSnackbar } from "notistack";
import React, { useEffect, useState } from "react";
import { config } from "../App";
import Footer from "./Footer";
import Header from "./Header";
import ProductCard from "./ProductCard"
import "./Products.css";
import Cart, { generateCartItemsFrom } from "./Cart";
import { Warning } from "@mui/icons-material";

// Definition of Data Structures used
/**
 * @typedef {Object} Product - Data on product available to buy
 * 
 * @property {string} name - The name or title of the product
import "./Products.css";


/**
 * @typedef {Object} CartItem -  - Data on product added to cart
 * 
 * @property {string} name - The name or title of the product in cart
 * @property {string} qty - The quantity of product added to cart
 * @property {string} category - The category that the product belongs to
 * @property {number} cost - The price to buy the product
 * @property {number} rating - The aggregate rating of the product (integer out of five)
 * @property {string} image - Contains URL for the product image
<<<<<<< ours
 * @property {string} _id - Unique ID for the product
 */


const Products = () => {

  const { enqueueSnackbar } = useSnackbar();

  const[loading,setLoading]=useState(false);
  const[products,setProducts]=useState([]);
  const[filteredProducts,setFilteredProducts]=useState([]);
  const[debounceTimeout,setDebounceTimeout]= useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    performAPICall();
  }, []);


  const token=localStorage.getItem("token");
  
  useEffect(() => {
    fetchCart(token)
    .then((cartData)=>generateCartItemsFrom(cartData,products))
    .then((cartItems)=>setItems(cartItems));
  }, [products]);


  // TODO: CRIO_TASK_MODULE_PRODUCTS - Fetch products data and store it
=======
 * @property {string} productId - Unique ID for the product
 */

const Products = () => {

>>>>>>> theirs
  /**
   * Make API call to get the products list and store it to display the products
   *
   * @returns { Array.<Product> }
   *      Array of objects with complete data on all available products
   *
   * API endpoint - "GET /products"
   *
   * Example for successful response from backend:
   * HTTP 200
   * [
   *      {
   *          "name": "iPhone XR",
   *          "category": "Phones",
   *          "cost": 100,
   *          "rating": 4,
   *          "image": "https://i.imgur.com/lulqWzW.jpg",
   *          "_id": "v4sLtEcMpzabRyfx"
   *      },
   *      {
   *          "name": "Basketball",
   *          "category": "Sports",
   *          "cost": 100,
   *          "rating": 5,
   *          "image": "https://i.imgur.com/lulqWzW.jpg",
   *          "_id": "upLK9JbQ4rMhTwt4"
   *      }
   * ]
   *
   * Example for failed response from backend:
   * HTTP 500
   * {
   *      "success": false,
   *      "message": "Something went wrong. Check the backend console for more details"
   * }
   */
  const performAPICall = async () => {
<<<<<<< ours

    try {
      setLoading(true);
      const response = await axios.get(`${config.endpoint}/products`);
      // console.log("Success:", response.data);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } 
    catch (error) {
      
      if(error.response && error.response.status===400)
      {
        enqueueSnackbar(`Error: ${error.response.data.message}`,{ variant: "error" });
      }
      else
      {
        enqueueSnackbar("Something went wrong. Check that the backend is running, reachable and returns valid JSON.",{ variant: "error" });
      }
      
    }
    finally {
        setLoading(false); // stop loader
      }

  };

  // TODO: CRIO_TASK_MODULE_PRODUCTS - Implement search logic
=======
  };

>>>>>>> theirs
  /**
   * Definition for search handler
   * This is the function that is called on adding new search keys
   *
   * @param {string} text
   *    Text user types in the search bar. To filter the displayed products based on this text.
   *
   * @returns { Array.<Product> }
   *      Array of objects with complete data on filtered set of products
   *
   * API endpoint - "GET /products/search?value=<search-query>"
   *
   */
<<<<<<< ours
  // doing 
  const performSearch = async (text) => {

      setLoading(true);
      try{
          const response= await axios.get(`${config.endpoint}/products/search?value=${text}`);
          // console.log(response.data);
          setFilteredProducts(response.data);
      }
      catch(error)
      {
        if(error.response && error.response.status===404)
        {
          // enqueueSnackbar(`Error: ${error.response.data.message}`,{ variant: "error" });
          setFilteredProducts([]);
        }
        else if(error.response && error.response.status===500)
        {
          enqueueSnackbar(`Error: ${error.response.data.message}`,{ variant: "error" });
          // enqueueSnackbar("Something went wrong. Check that the backend is running, reachable and returns valid JSON.",{ variant: "error" });
          setFilteredProducts(products);
        }
        else
        {
          enqueueSnackbar(`Something went wrong`,{ variant: "error" });
        }

      }
      finally{
        setLoading(false);
      }


  };

  // TODO: CRIO_TASK_MODULE_PRODUCTS - Optimise API calls with debounce search implementation
=======
  const performSearch = async (text) => {
  };

>>>>>>> theirs
  /**
   * Definition for debounce handler
   * With debounce, this is the function to be called whenever the user types text in the searchbar field
   *
   * @param {{ target: { value: string } }} event
   *    JS event object emitted from the search input field
   *
   * @param {NodeJS.Timeout} debounceTimeout
   *    Timer id set for the previous debounce call
   *
   */
  const debounceSearch = (event, debounceTimeout) => {
<<<<<<< ours
    const value=event.target.value;
    if(debounceTimeout)
    {
      clearTimeout(debounceTimeout);
    }

    const timeOut= setTimeout(async ()=>{
        await performSearch(value);
    },500)

    setDebounceTimeout(timeOut);

  };








  /**
   * Perform the API call to fetch the user's cart and return the response
   *
   * @param {string} token - Authentication token returned on login
   *
   * @returns { Array.<{ productId: string, qty: number }> | null }
   *    The response JSON object
   *
   * Example for successful response from backend:
   * HTTP 200
   * [
   *      {
   *          "productId": "KCRwjF7lN97HnEaY",
   *          "qty": 3
   *      },
   *      {
   *          "productId": "BW0jAAeDJmlZCF8i",
   *          "qty": 1
   *      }
   * ]
   *
   * Example for failed response from backend:
   * HTTP 401
   * {
   *      "success": false,
   *      "message": "Protected route, Oauth2 Bearer token not found"
   * }
   */
  const fetchCart = async (token) => {
    if (!token) return;

    try {
      // TODO: CRIO_TASK_MODULE_CART - Pass Bearer token inside "Authorization" header to get data from "GET /cart" API and return the response data
        const response= await axios.get(`${config.endpoint}/cart`, {
          headers: {
            'Authorization': `Bearer ${token}` 
          }
        })
        console.log(response.data);
        setItems(response.data);
        return (response.data);
    } catch (e) {
      if (e.response && e.response.status === 400) {
        enqueueSnackbar(e.response.data.message, { variant: "error" });
      } else {
        enqueueSnackbar(
          "Could not fetch cart details. Check that the backend is running, reachable and returns valid JSON.",
          {
            variant: "error",
          }
        );
      }
      return null;
    }
  };


  // TODO: CRIO_TASK_MODULE_CART - Return if a product already exists in the cart
  /**
   * Return if a product already is present in the cart
   *
   * @param { Array.<{ productId: String, quantity: Number }> } items
   *    Array of objects with productId and quantity of products in cart
   * @param { String } productId
   *    Id of a product to be checked
   *
   * @returns { Boolean }
   *    Whether a product of given "productId" exists in the "items" array
   *
   */
  const isItemInCart = (items, productId) => {
    return items.findIndex((item)=>item.productId===productId)!==-1;
  };

  /**
   * Perform the API call to add or update items in the user's cart and update local cart data to display the latest cart
   *
   * @param {string} token
   *    Authentication token returned on login
   * @param { Array.<{ productId: String, quantity: Number }> } items
   *    Array of objects with productId and quantity of products in cart
   * @param { Array.<Product> } products
   *    Array of objects with complete data on all available products
   * @param {string} productId
   *    ID of the product that is to be added or updated in cart
   * @param {number} qty
   *    How many of the product should be in the cart
   * @param {boolean} options
   *    If this function was triggered from the product card's "Add to Cart" button
   *
   * Example for successful response from backend:
   * HTTP 200 - Updated list of cart items
   * [
   *      {
   *          "productId": "KCRwjF7lN97HnEaY",
   *          "qty": 3
   *      },
   *      {
   *          "productId": "BW0jAAeDJmlZCF8i",
   *          "qty": 1
   *      }
   * ]
   *
   * Example for failed response from backend:
   * HTTP 404 - On invalid productId
   * {
   *      "success": false,
   *      "message": "Product doesn't exist"
   * }
   */
  const addToCart = async (
    token,
    items,
    products,
    productId,
    qty,
    options = { preventDuplicate: false }
  ) => {

    if(!token)
    {
      enqueueSnackbar("please log in to add items to the cart",{
        variant:"Warning",
      });
      return;
    }
    if(options.preventDuplicate && isItemInCart(items,productId))
    {
      enqueueSnackbar("item already in cart.Use the cart sidebar to update quantity or remove item",{
        variant:"Warning",
      });
      return;
    }

    try{
      const response=await axios.post(`${config.endpoint}/cart`,
      {
        productId,qty
      },
      {
        headers:
        {
          Authorization:`Bearer ${token}`
        }
      }
      )
      const cartItems=generateCartItemsFrom(response.data,products);
      setItems(cartItems);
    }
    catch(error)
    {
      if(error.response)
      {
        enqueueSnackbar(error.response.data.message,{variant:'error'});
      }
      else
      {
        enqueueSnackbar("Could not fetch the products.Check if the backend is running",{variant:'error'});
      }
    }
  };

  const displayProducts=()=>
  {
    return <>
    <Grid container>
    <Grid item className="product-grid">
      <Box className="hero">
        <p className="hero-heading">
          India’s <span className="hero-highlight">FASTEST DELIVERY</span>{" "}
          to your door step
        </p>
      </Box>
         {loading? (<Box>
           <CircularProgress variant="indeterminate" />
           <h4>Loading Products</h4>
         </Box>)
         :
           (
           <Grid container margin="1rem" padding="1rem" spacing={2}>
             {filteredProducts.length ? 
                     (filteredProducts.map((product)=>{
                       return <Grid item xs={6} md={3} key={product._id}>
                              
                           <ProductCard 
                             product={product}
                             handleAddToCart={()=>addToCart(token,items,products,product._id,1,{preventDuplicate:true})}
                           />
                           
                       </Grid>

                     }))
               :     <Box>

                         <SentimentDissatisfied color="action"/>
                         <h4 style={{color: "#636363"}}>No Products Found</h4>

                     </Box>
             }
           </Grid>
           )}
    </Grid>
  </Grid>
  </>

  }


  return (
    <div>
      <Header>
        {/* TODO: CRIO_TASK_MODULE_PRODUCTS - Display search bar in the header for Products page */}

        <TextField
        className="search-desktop"
        size="small"
        fullWidth
        InputProps={{
          className:"search",
          endAdornment: (
            <InputAdornment position="end">
              <Search color="primary" />
            </InputAdornment>
          ),
        }}
        placeholder="Search for items/categories"
        name="search"
        onChange={(e)=>{debounceSearch(e,debounceTimeout)}}
      />
      </Header>

      {/* Search view for mobiles */}
=======
  };







  return (
    <div>
      <Header>

      </Header>

>>>>>>> theirs
      <TextField
        className="search-mobile"
        size="small"
        fullWidth
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Search color="primary" />
            </InputAdornment>
          ),
        }}
        placeholder="Search for items/categories"
        name="search"
      />
<<<<<<< ours

        <Grid container>
          <Grid container>
            {localStorage.getItem("token") ?
            (
            <Grid container>
                <Grid item xs={12} md={9}>
                   {displayProducts()}
                </Grid>
                <Grid item xs={12} md={3}>
                  <Cart 
                  products={products}
                  items={items}
                  handleQuantity={addToCart}
                  />
                </Grid>
            </Grid>
            )
            :
            (
              displayProducts()
            )
            }
          </Grid>
        </Grid>
      <Footer />
    </div>
  );
 };
=======
      <Footer />
    </div>
  );
};
>>>>>>> theirs

export default Products;
