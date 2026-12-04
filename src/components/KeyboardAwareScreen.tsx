import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, View } from 'react-native';

type KeyboardAwareScreenProps = {
  children: React.ReactNode;
};

function KeyboardAwareScreen({
  children,
}: KeyboardAwareScreenProps): React.JSX.Element {
  const containerRef = useRef<View>(null);
  const [verticalOffset, setVerticalOffset] = useState(0);

  return (
    <View
      onLayout={() => {
        containerRef.current?.measureInWindow((_x, y) => {
          setVerticalOffset(y);
        });
      }}
      ref={containerRef}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={verticalOffset}
        style={styles.container}
      >
        {children}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export { KeyboardAwareScreen };
