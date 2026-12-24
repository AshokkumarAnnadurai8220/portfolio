export type FeatureStatus = "production" | "experimental";

export interface CaseStudyFeature {
  name: string;
  description: string;
  status: FeatureStatus;
}

export interface MetricOutcome {
  label: string;
  value: string;
  source: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  businessContext: string;
  engineerContribution: string;
  technicalDecisions: string[];
  architectureOverview: string;
  challengesAndSolutions: { challenge: string; solution: string }[];
  implementationDetails: string[];
  features: CaseStudyFeature[];
  verifiedOutcomes: MetricOutcome[];
  confidentialityNote: string;
  technologies: string[];
}
