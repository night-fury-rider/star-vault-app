import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  ScrollView,
  TextInput,
  View,
  type ScrollViewProps,
} from 'react-native';
import type { ScrollViewHandle, ViewHandle } from '../types/ui.types';

const CONTENT_PADDING = 16;

const FIELD_TOP_MARGIN = 24;

const FOCUS_SCROLL_DELAY_MS = 120;

const FormScrollContext = createContext<() => void>(() => undefined);

const FormScrollView = forwardRef<ScrollViewHandle, ScrollViewProps>(
  ({ children, ...props }, ref) => {
    const contentRef = useRef<ViewHandle>(null);
    const scrollRef = useRef<ScrollViewHandle>(null);

    useImperativeHandle(ref, () => scrollRef.current as ScrollViewHandle);

    const scrollToFocusedInput = useCallback(() => {
      setTimeout(() => {
        const input = TextInput.State.currentlyFocusedInput();
        const content = contentRef.current;

        if (!input || !content) {
          return;
        }

        input.measureLayout(
          content,
          (_x, y) => {
            scrollRef.current?.scrollTo({
              animated: true,
              y: Math.max(y + CONTENT_PADDING - FIELD_TOP_MARGIN, 0),
            });
          },
          () => undefined,
        );
      }, FOCUS_SCROLL_DELAY_MS);
    }, []);

    return (
      <FormScrollContext.Provider value={scrollToFocusedInput}>
        <ScrollView {...props} ref={scrollRef}>
          <View collapsable={false} ref={contentRef}>
            {children}
          </View>
        </ScrollView>
      </FormScrollContext.Provider>
    );
  },
);

FormScrollView.displayName = 'FormScrollView';

const useScrollToFocusedInput = (): (() => void) =>
  useContext(FormScrollContext);

export { FormScrollView, useScrollToFocusedInput };
