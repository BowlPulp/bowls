"use client";

import { NotFoundSearch } from "./not-found-search";
import { Fit } from "./fit";

export default function Demo() {
  return (
    <Fit>
      <NotFoundSearch
        links={[
          { label: "Dashboard", href: "#dashboard", hint: "Overview" },
          { label: "Billing", href: "#billing", hint: "Plans & invoices" },
          { label: "API reference", href: "#api", hint: "Docs" },
        ]}
      />
    </Fit>
  );
}
