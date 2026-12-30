import { notFound } from "next/navigation";
import { ModelDetailView } from "@/components/models/model-detail-view";
import {
  RESEARCH_MODELS,
  getResearchModelBySlug,
} from "@/content/research/models-catalogue";

export function generateStaticParams() {
  return RESEARCH_MODELS.map((m) => ({ slug: m.slug }));
}

export default async function ModelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const model = getResearchModelBySlug(slug);
  if (!model) notFound();
  return <ModelDetailView model={model} />;
}
