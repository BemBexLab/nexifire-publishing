"use client";

import { usePathname } from "next/navigation";

import Footer from "./Footer";
import { getFooterDataForRoute } from "@/data/footer";

const ConditionalFooter = () => {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const footerData = getFooterDataForRoute(pathname);

  return <Footer {...footerData} />;
};

export default ConditionalFooter;
