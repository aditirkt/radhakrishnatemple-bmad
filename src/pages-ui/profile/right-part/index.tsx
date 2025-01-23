import { FC, ReactNode } from 'react';

import { ProfileTabs } from '..';

import { DetailsTab } from './details-tab';
import { HistoryTab } from './history-tab';

const tabPanels: Record<ProfileTabs, ReactNode> = {
  details: <DetailsTab />,
  history: <HistoryTab />,
};

export const RightPart: FC<{ currentTab: ProfileTabs }> = ({ currentTab }) => {
  return (
    <div className="flex w-full shrink-0 flex-col items-start gap-6 p-4 md:max-w-[calc(100%-384px)] md:px-10 md:pb-[144px] md:pt-14 lg:gap-12 lg:py-8">
      {tabPanels[currentTab]}
    </div>
  );
};
