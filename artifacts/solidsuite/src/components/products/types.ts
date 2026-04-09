export type ProductFeature = {
  title: string;
  description: string;
};

export type ProductWorkflowStep = {
  title: string;
  description: string;
};

export type ProductIntegration = {
  module: string;
  description: string;
};

export type ProductPageData = {
  slug:
    | "hrms"
    | "asset-management"
    | "helpdesk"
    | "vendor-management"
    | "license-store"
    | "meeting-room"
    | "seating-arrangement"
    | "visitor-management"
    | "food-voting"
    | "project-management";
  name: string;
  headline: string;
  description: string;
  problem: string;
  solution: string;
  features: ProductFeature[];
  workflow: ProductWorkflowStep[];
  integrations: ProductIntegration[];
  benefits: string[];
  useCases: string[];
  finalCta: string;
};
