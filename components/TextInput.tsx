import React from "react";
import { TextInput, TextInputProps } from "react-native";

interface Props extends TextInputProps {}
      
const StyledTextInput = ({ style, ...props }: Props) => {
  return (
    <TextInput
      style={[
        {
          borderRadius: 10,
          backgroundColor: "lightgray",
          paddingVertical: 8,
          paddingHorizontal: 16,
        },
        style,
      ]}
      {...props}
    />
  );
};

export default StyledTextInput;
