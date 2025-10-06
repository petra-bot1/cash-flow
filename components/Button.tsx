import { ReactNode } from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";

interface Props extends PressableProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const Button = ({ children, style, ...props }: Props) => {
  return (
    <Pressable {...props}>
      <View
        style={[
          {
            backgroundColor: "lightgreen",
            borderRadius: 10,
            paddingVertical: 8,
            paddingHorizontal: 16,
            justifyContent: "center",
            alignItems: "center",
          },
          style,
        ]}
      >
        <Text style={{ fontWeight: "500" }}>{children}</Text>
      </View>
    </Pressable>
  );
};

export default Button;
