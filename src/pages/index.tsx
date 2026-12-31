import React, { useState } from "react";
import { Link } from "gatsby";
import { Dropdown } from "react-bulma-components";
import {sample} from "lodash";
import Barcode from "react-barcode";

import Layout from "../components/Layout";
import SEO from "../components/Head";
import { Card, cards } from "../libs/cards";

export const Head = () => <SEO title="Borrow my Clubcard" />;

const UsingTypescript: React.FC = () => {
  const [card, setCard] = useState<Card>();
  return (
    <Layout>
      <section className="section">
        <div className="container is-max-desktop">
          <div className="mb-6">
            <h1 className="title is-2">Borrow my Clubcard</h1>
            <p className="subtitle">
              Supermarkets often offer discounts to card members. Left yours at home?
              Borrow a card for your shop today and get the prices you deserve.
            </p>
          </div>
          <div className="columns">
            <div className="column">
              <div className="box">
                <h2 className="title is-4">Borrow a card</h2>
                <p className="mb-4">Choose a supermarket to show a barcode.</p>
                <Dropdown value={card} onChange={(v: Card) => setCard(v)}>
                  <Dropdown.Item value={undefined}>Please Select</Dropdown.Item>
                  <Dropdown.Divider/>
                  {cards.map(c => <Dropdown.Item key={c.shop} value={c}>{c.shop}</Dropdown.Item>)}
                </Dropdown>
                {card ? (
                  <div className="mt-4" style={{ overflowX: "auto" }}>
                    <Barcode value={sample(card.number) || ''}></Barcode>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="column">
              <div className="box">
                <h2 className="title is-4">Escape from Lidl</h2>
                <p className="mb-4">Need a Lidl exit barcode? Generate one here.</p>
                <Link className="button is-link" to="/escapeLidl/">
                  Get an exit barcode
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default UsingTypescript;
