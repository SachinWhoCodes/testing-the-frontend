import React from "react";
import Image from "next/image";

interface AuthHeaderProps {
  title: string;
  description: string;
}

const AuthHeader = ({ title, description }: AuthHeaderProps) => {
  return (
    <div className="text-center">
      <div className="relative size-10 sm:size-12 mx-auto mb-2 md:mb-3">
        <Image
          src="/apple-icon.png"
          alt="Talkfever Icon"
          fill
          className="object-contain"
          priority
          fetchPriority="high"
        />
      </div>
      <h1 className="text-xl min-500:text-2xl sm:text-3xl font-semibold">{title}</h1>
      <p className="mt-1 sm:mt-2 text-sm text-black/70">{description}</p>
    </div>
  );
};

export default AuthHeader;
