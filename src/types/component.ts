import { EventData } from "./event";

export interface ComponentBaseProps {
  className?: string;
}

export interface EventComponentProps extends ComponentBaseProps {
  eventSlug: string;
}

export interface EventDataProps extends ComponentBaseProps {
  eventData: EventData;
}

export interface RegistrationFormProps extends ComponentBaseProps {
  uuid: string;
}

export interface HeroSectionProps extends EventDataProps {}

export interface DescriptionSectionProps extends EventDataProps {}

export interface ScheduleSectionProps extends EventComponentProps {}

export interface FAQSectionProps extends EventComponentProps {}

export interface GalleryProps extends EventComponentProps {}

export interface SponsorsSectionProps extends EventComponentProps {}
