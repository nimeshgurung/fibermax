import { Text } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { HeaderScreen } from '@/shared/header';
import { PageCta } from './PageCta.component';
import type { CtaProps } from './PageCta.component';

type ChallengePageProps = {
  title: string;
  sub?: ReactNode;
  children: ReactNode;
  cta?: CtaProps;
  overlay?: ReactNode;
  full?: boolean;
};

const PAGE_CONTENT = { paddingHorizontal: 16, gap: 16 } as const;

export function ChallengePage({ title, sub, children, cta, overlay, full }: ChallengePageProps) {
  return (
    <HeaderScreen
      title={title}
      subtitle={sub}
      back="Back to Challenges"
      fixed={full}
      bottomFade={!full}
      contentStyle={PAGE_CONTENT}
      overlay={
        <>
          {overlay}
          {cta ? <PageCta {...cta} /> : null}
        </>
      }
    >
      {children}
    </HeaderScreen>
  );
}

export function PageSub({ text }: { text: string }) {
  return (
    <Text variant="footnote" color="textMuted" emphasized size={13} leading={15.6}>
      {text}
    </Text>
  );
}
