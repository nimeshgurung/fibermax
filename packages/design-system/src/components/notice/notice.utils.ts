import type { IconName } from '../../icons';
import { noticeQueueLimit, noticeTiming } from './notice.constants';

export type NoticeRequest = {
  message: string;
  detail?: string;
  icon?: IconName;
};

export type QueuedNotice = NoticeRequest & { id: number };

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function spokenNotice({ message, detail }: NoticeRequest): string {
  return detail ? `${message}, ${detail}` : message;
}

export function noticeDuration(notice: NoticeRequest, screenReaderEnabled: boolean): number {
  const reading = noticeTiming.base + wordCount(spokenNotice(notice)) * noticeTiming.perWord;
  const visible = Math.min(noticeTiming.maximum, Math.max(noticeTiming.minimum, reading));
  return Math.round(screenReaderEnabled ? visible * noticeTiming.screenReaderFactor : visible);
}

export function enqueueNotice(
  queue: readonly QueuedNotice[],
  notice: QueuedNotice,
  limit: number = noticeQueueLimit,
): QueuedNotice[] {
  const [showing, ...waiting] = queue;
  const spoken = spokenNotice(notice);
  if (queue.some((queued) => spokenNotice(queued) === spoken)) return [...queue];
  if (!showing) return [notice];
  const kept = [...waiting, notice].slice(-Math.max(1, limit - 1));
  return [showing, ...kept];
}
