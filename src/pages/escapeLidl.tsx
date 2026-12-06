import React from "react";
import Barcode from "react-barcode";

import Layout from "../components/Layout";
import SEO from "../components/Head";

export const Head = () => <SEO title="Escape Lidl" />;

//examples
// 0888007508945276200526 20.05.26
// 0888007507762978220726 22.07.26
// 0888007908163875130546 13.05.26
// 088800790{code from receipt}{date}
// 0888007508992176200516 20.05.26

const UsingTypescript: React.FC = () => {
    const today = new Date();
    const storeCode = Math.random() > 0.5 ? "5" : "9";
    const receiptCode = String(Math.floor(Math.random() * 100000000)).padStart(8, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = String(today.getFullYear()).slice(-2);
    
    const barcode = `0888007${storeCode}${receiptCode}${day}${month}${year}`;
    
    return (
      <Layout>
        <Barcode value={barcode}></Barcode>
      </Layout>
    );
  };

export default UsingTypescript;
