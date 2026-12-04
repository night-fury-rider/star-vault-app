import type { ComponentRef } from 'react';
import type { ScrollView, View } from 'react-native';

type ScrollViewHandle = ComponentRef<typeof ScrollView>;

type ViewHandle = ComponentRef<typeof View>;

export { type ScrollViewHandle, type ViewHandle };
