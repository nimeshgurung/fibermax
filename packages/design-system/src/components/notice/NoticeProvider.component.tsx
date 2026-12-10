import { useCallback, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { NoticeContext } from './notice.context';
import { enqueueNotice } from './notice.utils';
import type { NoticeRequest, QueuedNotice } from './notice.utils';
import { NoticePill } from './NoticePill.component';

type NoticeProviderProps = {
  children: ReactNode;
};

export function NoticeProvider({ children }: NoticeProviderProps) {
  const [queue, setQueue] = useState<readonly QueuedNotice[]>([]);
  const lastIdRef = useRef(0);

  const show = useCallback((request: NoticeRequest) => {
    lastIdRef.current += 1;
    const notice = { ...request, id: lastIdRef.current };
    setQueue((current) => enqueueNotice(current, notice));
  }, []);

  const showNext = useCallback(() => {
    setQueue((current) => current.slice(1));
  }, []);

  const controls = useMemo(() => ({ show }), [show]);
  const current = queue[0];

  return (
    <NoticeContext value={controls}>
      {children}
      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        {current ? <NoticePill key={current.id} notice={current} onHidden={showNext} /> : null}
      </View>
    </NoticeContext>
  );
}
