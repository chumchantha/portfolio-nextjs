import React from "react";
import Container from "../Container";

const MobileMenu = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-foreground/10 py-2 pb-4">
      <Container>{children}</Container>
    </div>
  );
};

export default MobileMenu;
