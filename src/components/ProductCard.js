import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";
import React from "react";
import "./ProductCard.css";



const ProductCard = ({ product, handleAddToCart }) => {

//   const dummyData=
// {
// "name":"Tan Leatherette Weekender Duffle",
// "category":"Fashion",
// "cost":150,
// "rating":4,
// "image":"https://crio-directus-assets.s3.ap-south-1.amazonaws.com/ff071a1c-1099-48f9-9b03-f858ccc53832.png",
// "_id":"PmInA797xJhMIPti"
// }
// console.log(product);

  return (
    <Card  sx={{ maxWidth:250 }}>
      <CardMedia
        sx={{ height: 200 }}
        component="img"
        image={product.image}
        title={product.name}
      />
      <CardContent>
        <Typography>
          {product.name}
        </Typography>
        <Typography >
          ${product.cost}
        </Typography>
        <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
      </CardContent>

      <CardActions>
        <Button variant="contained">ADD TO CART</Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
