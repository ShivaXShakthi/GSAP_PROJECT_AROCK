import { Tilt } from "@jdion/tilt-react";

const MenuLeft = () => {
  return (
   <Tilt className="overflow-hidden w-2/3 h-full relative px-[2.5vw] py-[1.5vw]">
      <h1 className="h-full w-full flex items-center justify-center relative">
        <img className="absolute scale-[0.97] opacity-20 h-full w-full object-cover object-center" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" />
        <img className="absolute scale-[0.94] opacity-50 h-full w-full object-cover object-center" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" />
        <img className="absolute scale-[0.91] opacity-70 h-full w-full object-cover object-center" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" />
        <img className="absolute opacity-50 h-full w-full object-cover object-center" src="https://images.prismic.io/arock-website-2023/9ef06a29-91de-4fb2-bb2a-2d208f8fcc2a_AROCK-_1497.jpg?fm=webp&q=100&fit=crop" />
      </h1>
    </Tilt>
  );
}   

export default MenuLeft;