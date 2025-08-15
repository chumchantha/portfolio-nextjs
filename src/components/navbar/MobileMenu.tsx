import React from "react";
import Container from "../Container";

const MobileMenu = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="fixed z-50 inset-x-0 bg-background/20 backdrop-blur-xl py-2 pb-4">
      <Container>{children}</Container>
    </div>
  );
};

export default MobileMenu;
