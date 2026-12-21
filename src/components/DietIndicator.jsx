import React from "react";

export const DietIcon = ({ diet }) => (
  <span className={"diet-icon " + (diet === "veg" ? "veg" : "non-veg")} aria-hidden="true"><span /></span>
);

const DietIndicator = ({ diet }) => (
  <span className={"diet-indicator " + diet}><DietIcon diet={diet} />{diet === "veg" ? "Veg" : "Non-Veg"}</span>
);

export default DietIndicator;
