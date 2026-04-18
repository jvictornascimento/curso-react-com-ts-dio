import { Button as ChakraButton } from "@chakra-ui/react";

type ButtonProps = {
  onClick: () => void;
  label: string;
};

export function Button({ onClick, label }: ButtonProps) {
  return (
    <ChakraButton colorPalette="teal" width="100%" onClick={onClick}>
      {label}
    </ChakraButton>
  );
}