export interface HelpPage {
  slug: string;
  title: string;
}

export interface IndexedHelpPage {
  character: string;
  helpPages: HelpPage[];
}
