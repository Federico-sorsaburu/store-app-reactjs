import React, { useEffect, useState } from "react";
import { getProductos } from "../mock/AsyncService";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";

const ItemListContainer = ({ saludar }) => {
  const [data, setData] = useState([]);
  const { type } = useParams();
  const [loader, setLoader] = useState(false);
  useEffect(() => {
    setLoader(true);
    getProductos()
      .then((res) => {
        if (type) {
          setData(res.filter((prod) => prod.categoria === type));
        } else {
          setData(res);
        }
      })
      .catch((error) => console.log(error));
  }, [type]);
  return (
    <>
      <ItemList data={data} />
    </>
  );
};

export default ItemListContainer;
