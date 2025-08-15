import React, { ReactNode } from "react";

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="mx-auto max-w-lg px-4 sm:px-6">{children}</div>;
};

export default Container;
