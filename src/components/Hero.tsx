import React from "react";
import { Avatar } from "./ui/avatar";
import { AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { Button } from "./ui/button";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="flex flex-col gap-4">
      <Avatar className="size-40 grayscale-75">
        <AvatarImage src="https://github.com/shadcn.png" alt="avatar" />
        <AvatarFallback>SOY</AvatarFallback>
      </Avatar>
      <div className="flex flex-col gap-2">
        <p className="text-4xl font-extrabold tracking-tight text-balance">
          Hello, I&apos;m Chantha.
        </p>
        <p className="text-muted-foreground text-xl text-pretty">
          Most designers can&apos;t code. Most developers can&apos;t design. I
          do both. 3 years turning ideas into profitable products.
        </p>
      </div>
      <div className="flex gap-4 justify-center items-center">
        <Button className="w-1/2 shadow-md">
          <Link href="https://t.me/chum_chantha" target="_blank">
            Hire me
          </Link>
        </Button>
        <Button className="w-1/2 " variant="green">
          <span className="flex items-center gap-2">
            {/* Dot Custom */}
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2 bg-lime-500"></span>
            </span>
            Available
          </span>
        </Button>
      </div>
    </section>
  );
};

export default Hero;
