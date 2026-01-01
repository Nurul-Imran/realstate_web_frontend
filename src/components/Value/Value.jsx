import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import "react-accessible-accordion/dist/fancy-example.css";
import { MdArrowDropDown } from "react-icons/md";

import "./Value.css";
import data from "../../utils/accordion";

const Value = () => {
  return (
    <section className="value-wrapper" id="Value">
      <div className="innerWidth paddings flexColCenter value-container">
        <div className="value-left">
          <div className="value-left-image image-container">
            <img src="/value.png" alt="Image Of Value Section" />
          </div>
        </div>
        <div className="value-right">
          <div className="value-right-text">
            <span className="orangeText">Our Value</span>
            <h2 className="primaryText">Value We Give to You</h2>
            <p className="secondaryText">
              We always ready to help by providijng the best services for you.{" "}
              <br />
              We beleive a good blace to live can make your life better
            </p>
          </div>
          <Accordion
            className="accordion"
            allowMultipleExpanded={false}
            preExpanded={[0]}
          >
            {data.map((item, index) => {
              const [className, setClassName] = useState(null);
              return (
                <AccordionItem
                  key={index}
                  uuid={index}
                  className={`accordionItem ${className}`}
                >
                  <AccordionItemHeading className="accordion-item-heading">
                    <AccordionItemButton className="accordion-button">
                      <AccordionItemState>
                        {({ expanded }) => (
                            
                          <>
                            {expanded ? setClassName("expanded") : setClassName("collapsed")}
                            <div className="flexCenter icon">{item.icon}</div>
                            <h3 className="primaryText">{item.heading}</h3>
                            <div className="flexCenter icon">
                              <MdArrowDropDown />
                            </div>
                          </>
                        )}
                      </AccordionItemState>
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel>
                    <p className="secondaryText">{item.detail}</p>
                  </AccordionItemPanel>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Value;
